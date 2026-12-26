#!/usr/bin/env node
import http from 'node:http';
import https from 'node:https';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const CERT_DIR = path.join(ROOT, '.local-cert');
const KEY_PATH = path.join(CERT_DIR, 'key.pem');
const CERT_PATH = path.join(CERT_DIR, 'cert.pem');

const HOST = process.env.HOST || '0.0.0.0';
const PREFERRED_PORT = Number(process.env.PORT) || 8765;
const PREFERRED_HTTPS_PORT = Number(process.env.HTTPS_PORT) || 8443;
const DISABLE_HTTPS = process.env.DISABLE_HTTPS === '1';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.ico': 'image/x-icon',
  '.wav': 'audio/wav',
  '.mp3': 'audio/mpeg',
};

let actualHttpPort = PREFERRED_PORT;
let actualHttpsPort = DISABLE_HTTPS ? null : PREFERRED_HTTPS_PORT;

function getLanIps() {
  const ifaces = os.networkInterfaces();
  const preferred = [];
  const fallback = [];
  for (const list of Object.values(ifaces)) {
    if (!Array.isArray(list)) continue;
    for (const net of list) {
      const isV4 = net.family === 'IPv4' || net.family === 4;
      if (!isV4 || net.internal || !net.address) continue;
      if (net.address.startsWith('169.254.')) {
        fallback.push(net.address);
      } else {
        preferred.push(net.address);
      }
    }
  }
  const unique = [...new Set(preferred.length > 0 ? preferred : fallback)];
  unique.sort((a, b) => {
    const rank = (ip) => (ip.startsWith('192.168.') ? 0 : ip.startsWith('10.') ? 1 : 2);
    return rank(a) - rank(b) || a.localeCompare(b);
  });
  return unique;
}

// --- Pure node:crypto ASN.1 DER encoder for RFC 5280 ECDSA P-256 self-signed X.509 v3 ---

function derLen(len) {
  if (len < 0x80) return Buffer.from([len]);
  const bytes = [];
  let n = len;
  while (n > 0) {
    bytes.unshift(n & 0xff);
    n >>>= 8;
  }
  return Buffer.from([0x80 | bytes.length, ...bytes]);
}

function derTag(tag, content) {
  const body = Buffer.isBuffer(content) ? content : Buffer.from(content);
  return Buffer.concat([Buffer.from([tag]), derLen(body.length), body]);
}

function derSeq(...items) {
  return derTag(0x30, Buffer.concat(items));
}

function derSet(...items) {
  return derTag(0x31, Buffer.concat(items));
}

function derOid(oidStr) {
  const parts = oidStr.split('.').map(Number);
  const out = [40 * parts[0] + parts[1]];
  for (let i = 2; i < parts.length; i++) {
    let val = parts[i];
    if (val === 0) {
      out.push(0);
      continue;
    }
    const enc = [val & 0x7f];
    val = Math.floor(val / 128);
    while (val > 0) {
      enc.unshift((val & 0x7f) | 0x80);
      val = Math.floor(val / 128);
    }
    out.push(...enc);
  }
  return derTag(0x06, Buffer.from(out));
}

function derInt(val) {
  let buf;
  if (Buffer.isBuffer(val)) {
    buf = Buffer.from(val);
  } else {
    let n = BigInt(val);
    if (n === 0n) return derTag(0x02, Buffer.from([0]));
    const bytes = [];
    while (n > 0n) {
      bytes.unshift(Number(n & 0xffn));
      n >>= 8n;
    }
    buf = Buffer.from(bytes);
  }
  let start = 0;
  while (start < buf.length - 1 && buf[start] === 0 && (buf[start + 1] & 0x80) === 0) {
    start++;
  }
  buf = buf.subarray(start);
  if (buf[0] & 0x80) {
    buf = Buffer.concat([Buffer.from([0]), buf]);
  }
  return derTag(0x02, buf);
}

function derBool(value) {
  return derTag(0x01, Buffer.from([value ? 0xff : 0x00]));
}

function derBitString(buf, unusedBits = 0) {
  return derTag(0x03, Buffer.concat([Buffer.from([unusedBits]), buf]));
}

function derOctetString(buf) {
  return derTag(0x04, buf);
}

function derUtf8String(str) {
  return derTag(0x0c, Buffer.from(str, 'utf8'));
}

function derContext(num, buf, constructed = true) {
  return derTag((constructed ? 0xa0 : 0x80) | num, buf);
}

function pad2(n) {
  return String(n).padStart(2, '0');
}

function derTime(date) {
  const y = date.getUTCFullYear();
  const rest =
    pad2(date.getUTCMonth() + 1) +
    pad2(date.getUTCDate()) +
    pad2(date.getUTCHours()) +
    pad2(date.getUTCMinutes()) +
    pad2(date.getUTCSeconds()) +
    'Z';
  if (y < 2050) {
    return derTag(0x17, Buffer.from(pad2(y % 100) + rest, 'ascii'));
  }
  return derTag(0x18, Buffer.from(String(y) + rest, 'ascii'));
}

function derToPem(label, derBuf) {
  const b64 = derBuf.toString('base64');
  const lines = b64.match(/.{1,64}/g) || [];
  return `-----BEGIN ${label}-----\n${lines.join('\n')}\n-----END ${label}-----\n`;
}

function generateSelfSignedCert(lanIps) {
  const { privateKey, publicKey } = crypto.generateKeyPairSync('ec', {
    namedCurve: 'P-256',
  });
  const keyPem = privateKey.export({ type: 'pkcs8', format: 'pem' });
  const spkiDer = publicKey.export({ type: 'spki', format: 'der' });

  const serialBytes = crypto.randomBytes(16);
  serialBytes[0] = (serialBytes[0] & 0x7f) || 0x01; // positive non-zero serial

  // ecdsa-with-SHA256 (1.2.840.10045.4.3.2) — no NULL parameter per RFC 5754
  const sigAlg = derSeq(derOid('1.2.840.10045.4.3.2'));

  const name = derSeq(
    derSet(derSeq(derOid('2.5.4.3'), derUtf8String("Sammy's Snake Sounds Local")))
  );

  const now = Date.now();
  const notBefore = new Date(now - 24 * 60 * 60 * 1000);
  const notAfter = new Date(now + 365 * 24 * 60 * 60 * 1000);
  const validity = derSeq(derTime(notBefore), derTime(notAfter));

  // SubjectAltName GeneralNames: DNS:localhost + IP:127.0.0.1 + all current LAN IPv4 addresses
  const sanEntries = [
    derContext(2, Buffer.from('localhost', 'ascii'), false), // dNSName
  ];
  const ipList = [...new Set(['127.0.0.1', ...lanIps])];
  for (const ip of ipList) {
    const octets = ip.split('.').map(Number);
    if (octets.length === 4 && octets.every((o) => Number.isInteger(o) && o >= 0 && o <= 255)) {
      sanEntries.push(derContext(7, Buffer.from(octets), false)); // iPAddress
    }
  }
  const sanValue = derSeq(...sanEntries);

  // X.509 v3 extensions
  const basicConstraintsExt = derSeq(
    derOid('2.5.29.19'),
    derBool(true),
    derOctetString(derSeq()) // CA:FALSE
  );
  const keyUsageExt = derSeq(
    derOid('2.5.29.15'),
    derBool(true),
    derOctetString(derBitString(Buffer.from([0x80]), 7)) // digitalSignature
  );
  const extKeyUsageExt = derSeq(
    derOid('2.5.29.37'),
    derOctetString(derSeq(derOid('1.3.6.1.5.5.7.3.1'))) // id-kp-serverAuth
  );
  const sanExt = derSeq(
    derOid('2.5.29.17'),
    derOctetString(sanValue)
  );

  const extensions = derContext(
    3,
    derSeq(basicConstraintsExt, keyUsageExt, extKeyUsageExt, sanExt),
    true
  );

  const tbsCert = derSeq(
    derContext(0, derInt(2), true), // v3
    derInt(serialBytes),
    sigAlg,
    name,
    validity,
    name,
    spkiDer,
    extensions
  );

  const signature = crypto.sign('sha256', tbsCert, privateKey);
  const certDer = derSeq(tbsCert, sigAlg, derBitString(signature, 0));
  const certPem = derToPem('CERTIFICATE', certDer);

  // Validate generated certificate strictly via Node's OpenSSL-backed X509Certificate
  new crypto.X509Certificate(certPem);

  return { keyPem, certPem };
}

function isCachedCertValid(keyPem, certPem, lanIps) {
  try {
    const x509 = new crypto.X509Certificate(certPem);
    const privKey = crypto.createPrivateKey(keyPem);
    if (!x509.checkPrivateKey(privKey)) return false;

    const now = Date.now();
    const validFrom = Date.parse(x509.validFrom);
    const validTo = Date.parse(x509.validTo);
    const sevenDays = 7 * 24 * 60 * 60 * 1000;
    if (!Number.isFinite(validFrom) || !Number.isFinite(validTo)) return false;
    if (validFrom > now || validTo < now + sevenDays) return false;

    const san = x509.subjectAltName || '';
    const sanItems = new Set(san.split(',').map((s) => s.trim()));
    if (!sanItems.has('DNS:localhost')) return false;
    if (!sanItems.has('IP Address:127.0.0.1')) return false;
    for (const ip of lanIps) {
      if (!sanItems.has(`IP Address:${ip}`)) return false;
    }
    return true;
  } catch {
    return false;
  }
}

function loadOrCreateLocalCert(lanIps) {
  if (fs.existsSync(KEY_PATH) && fs.existsSync(CERT_PATH)) {
    try {
      const keyPem = fs.readFileSync(KEY_PATH, 'utf8');
      const certPem = fs.readFileSync(CERT_PATH, 'utf8');
      if (isCachedCertValid(keyPem, certPem, lanIps)) {
        return { key: keyPem, cert: certPem, regenerated: false };
      }
    } catch {
      // Regenerate below
    }
  }
  const { keyPem, certPem } = generateSelfSignedCert(lanIps);
  fs.mkdirSync(CERT_DIR, { recursive: true });
  fs.writeFileSync(KEY_PATH, keyPem, { mode: 0o600 });
  fs.writeFileSync(CERT_PATH, certPem, 'utf8');
  return { key: keyPem, cert: certPem, regenerated: true };
}

function handleRequest(req, res) {
  let url;
  try {
    url = new URL(req.url || '/', `http://localhost:${actualHttpPort}`);
  } catch {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Bad request');
    return;
  }

  let rel;
  try {
    rel = decodeURIComponent(url.pathname);
  } catch {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Bad path encoding');
    return;
  }

  if (rel === '/api/lan-info' && req.method === 'GET') {
    const lanIps = getLanIps();
    const payload = {
      port: actualHttpPort,
      httpsPort: actualHttpsPort,
      lanIps,
      httpUrls: [
        `http://localhost:${actualHttpPort}`,
        ...lanIps.map((ip) => `http://${ip}:${actualHttpPort}`),
      ],
      httpsUrls: actualHttpsPort
        ? lanIps.map((ip) => `https://${ip}:${actualHttpsPort}`)
        : [],
    };
    res.writeHead(200, {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    });
    res.end(JSON.stringify(payload));
    return;
  }

  if (rel === '/' || rel === '') rel = '/index.html';

  const target = path.resolve(ROOT, '.' + rel);
  if (target !== ROOT && !target.startsWith(ROOT + path.sep)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  fs.stat(target, (err, st) => {
    if (err || !st.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }
    const ext = path.extname(target).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Cache-Control': 'no-store',
    });
    fs.createReadStream(target).pipe(res);
  });
}

function listenWithFallback(srv, preferredPort, host) {
  return new Promise((resolve, reject) => {
    const tryPort = (port) => {
      const onError = (err) => {
        if (err.code === 'EADDRINUSE' && port === preferredPort && preferredPort !== 0) {
          tryPort(0);
        } else {
          reject(err);
        }
      };
      srv.once('error', onError);
      srv.listen(port, host, () => {
        srv.off('error', onError);
        const addr = srv.address();
        resolve(typeof addr === 'object' && addr ? addr.port : port);
      });
    };
    tryPort(preferredPort);
  });
}

async function main() {
  const lanIps = getLanIps();
  const httpServer = http.createServer(handleRequest);
  actualHttpPort = await listenWithFallback(httpServer, PREFERRED_PORT, HOST);

  let httpsServer = null;
  if (!DISABLE_HTTPS) {
    try {
      const { key, cert } = loadOrCreateLocalCert(lanIps);
      httpsServer = https.createServer({ key, cert }, handleRequest);
      actualHttpsPort = await listenWithFallback(httpsServer, PREFERRED_HTTPS_PORT, HOST);
    } catch (err) {
      actualHttpsPort = null;
      console.error('Could not start HTTPS server:', err?.message || err);
    }
  } else {
    actualHttpsPort = null;
  }

  console.log("Sammy's Snake Sounds running!");
  console.log(`  PC (HTTP):            http://localhost:${actualHttpPort}`);
  if (actualHttpsPort) {
    if (lanIps.length > 0) {
      for (const ip of lanIps) {
        console.log(`  Tablet/Phone (HTTPS): https://${ip}:${actualHttpsPort}`);
      }
      console.log('  (On tablet/phone first visit: tap Advanced -> Proceed to trust this PC)');
    } else {
      console.log(`  Local (HTTPS):        https://localhost:${actualHttpsPort}`);
    }
  }

  const shutdown = () => {
    httpServer.close(() => {});
    if (httpsServer) httpsServer.close(() => {});
    process.exit(0);
  };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
