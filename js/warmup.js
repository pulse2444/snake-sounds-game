// Animated Center-Air Mouth Guide SVG + "Snake Hiss Warm-Up" Bubble Meadow Game

export function renderMouthGuideSVG({ compact = false, liveIdPrefix = 'mg' } = {}) {
  return `
    <div class="mouth-guide ${compact ? 'mouth-guide-compact' : ''}" id="${liveIdPrefix}-root">
      <svg viewBox="0 0 380 264" class="mouth-guide-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="How to make the snake sound: tongue behind bottom teeth and air through the center">
        <defs>
          <linearGradient id="${liveIdPrefix}-airGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#10b981"/>
            <stop offset="50%" stop-color="#38bdf8"/>
            <stop offset="100%" stop-color="#8b5cf6"/>
          </linearGradient>
          <linearGradient id="${liveIdPrefix}-skinGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#fde68a"/>
            <stop offset="100%" stop-color="#fcd34d"/>
          </linearGradient>
          <linearGradient id="${liveIdPrefix}-tongueGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#fb7185"/>
            <stop offset="100%" stop-color="#f43f5e"/>
          </linearGradient>
        </defs>

        <!-- Cozy card background inside SVG -->
        <rect x="6" y="6" width="368" height="252" rx="26" fill="#fffbeb" stroke="#fde68a" stroke-width="3"/>

        <!-- LEFT HALF: Side view / cross-section showing TONGUE BEHIND BOTTOM TEETH -->
        <g transform="translate(20, 20)">
          <rect x="0" y="0" width="160" height="184" rx="18" fill="#ffffff" stroke="#e2e8f0" stroke-width="2.5"/>
          <text x="80" y="22" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f766e">1. Hide Your Tongue</text>

          <!-- Outer mouth cavity (smiling profile) -->
          <path d="M22 68 Q62 56 106 60 Q124 64 128 84 Q130 112 110 128 Q78 138 30 130 Z"
            fill="#fecdd3" stroke="#e11d48" stroke-width="3" stroke-linejoin="round"/>
          <!-- Roof of mouth -->
          <path d="M26 68 Q66 58 106 62" stroke="#be123c" stroke-width="3" fill="none" stroke-linecap="round"/>

          <!-- Top & Bottom front teeth (gently close together!) -->
          <rect x="108" y="64" width="14" height="21" rx="4" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
          <rect x="108" y="88" width="14" height="20" rx="4" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>

          <!-- Animated pink tongue tucked BEHIND bottom front teeth -->
          <g class="guide-tongue">
            <path d="M28 122 C44 100 68 96 90 100 C102 102 104 106 104 112 C104 122 86 128 32 128 Z"
              fill="url(#${liveIdPrefix}-tongueGrad)" stroke="#be123c" stroke-width="2.5"/>
            <circle cx="99" cy="103" r="4" fill="#fde047" stroke="#b45309" stroke-width="1.5"/>
          </g>

          <!-- Narrow crisp air stream over tongue and out between teeth -->
          <path class="guide-air-line" d="M40 84 Q80 82 152 86"
            stroke="#10b981" stroke-width="4" stroke-dasharray="9 6" stroke-linecap="round" fill="none"/>
          <polygon points="154,86 144,80 144,92" fill="#10b981"/>

          <!-- Labels -->
          <text x="80" y="160" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">Tip tucked behind</text>
          <text x="80" y="173" text-anchor="middle" font-size="10.5" font-weight="800" fill="#e11d48">bottom front teeth</text>
        </g>

        <!-- RIGHT HALF: Front view with therapist's POINTING FINGER & CENTER AIR -->
        <g transform="translate(198, 20)">
          <rect x="0" y="0" width="160" height="184" rx="18" fill="#ffffff" stroke="#e2e8f0" stroke-width="2.5"/>
          <text x="80" y="22" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0369a1">2. Center Air Only!</text>

          <!-- Friendly smiling lips front view (shifted slightly higher) -->
          <path d="M24 58 Q80 44 136 58 Q126 90 80 92 Q34 90 24 58 Z"
            fill="#fb7185" stroke="#be123c" stroke-width="3" stroke-linejoin="round"/>
          <!-- Teeth grid gently closed -->
          <rect x="38" y="59" width="84" height="22" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
          <line x1="38" y1="70" x2="122" y2="70" stroke="#cbd5e1" stroke-width="2"/>
          <line x1="58" y1="59" x2="58" y2="81" stroke="#e2e8f0" stroke-width="1.5"/>
          <line x1="80" y1="59" x2="80" y2="81" stroke="#e2e8f0" stroke-width="1.5"/>
          <line x1="102" y1="59" x2="102" y2="81" stroke="#e2e8f0" stroke-width="1.5"/>

          <!-- Soft blocked side bumpers (air stays inside sides!) -->
          <g opacity="0.88">
            <rect x="20" y="57" width="10" height="26" rx="5" fill="#fed7aa" stroke="#ea580c" stroke-width="1.8"/>
            <rect x="130" y="57" width="10" height="26" rx="5" fill="#fed7aa" stroke="#ea580c" stroke-width="1.8"/>
            <text x="25" y="96" text-anchor="middle" font-size="9" font-weight="800" fill="#c2410c">no</text>
            <text x="135" y="96" text-anchor="middle" font-size="9" font-weight="800" fill="#c2410c">no</text>
          </g>

          <!-- Center sparkling air ribbons (brightens live with mic!) -->
          <g class="guide-center-air" id="${liveIdPrefix}-center-air">
            <path d="M80 73 L80 109" stroke="url(#${liveIdPrefix}-airGrad)" stroke-width="5.5" stroke-linecap="round" class="air-beam"/>
            <path d="M74 75 Q70 92 66 104" stroke="#38bdf8" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.7" class="air-beam"/>
            <path d="M86 75 Q90 92 94 104" stroke="#10b981" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.7" class="air-beam"/>
            <circle cx="80" cy="102" r="3.6" fill="#38bdf8" class="air-spark"/>
            <circle cx="71" cy="96" r="2.8" fill="#10b981" class="air-spark"/>
            <circle cx="89" cy="95" r="2.8" fill="#fbbf24" class="air-spark"/>
          </g>

          <!-- Animated therapist-style pointing finger aiming at the CENTER! -->
          <g class="guide-finger" transform="translate(80, 114)">
            <rect x="-7" y="0" width="14" height="20" rx="7" fill="url(#${liveIdPrefix}-skinGrad)" stroke="#d97706" stroke-width="2"/>
            <rect x="-4.5" y="2" width="9" height="6" rx="3" fill="#fffbeb" opacity="0.8"/>
            <path d="M-7 14 Q-15 14 -15 22 L-15 27 L15 27 L15 21 Q15 14 7 14" fill="url(#${liveIdPrefix}-skinGrad)" stroke="#d97706" stroke-width="2"/>
          </g>

          <text x="80" y="160" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">Point to the middle:</text>
          <text x="80" y="173" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369a1">Sssss-straight out!</text>
        </g>

        <!-- Bottom friendly mantra bar -->
        <rect x="20" y="216" width="340" height="30" rx="15" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="2"/>
        <text x="190" y="235" text-anchor="middle" font-size="11.5" font-weight="900" fill="#065f46">
          Smile  •  Tongue Down  •  Air Through the Center: "SSSSS!"
        </text>
      </svg>
    </div>
  `;
}

export class WarmupBubbleGame {
  constructor(canvas, { soundFX, onStarEarned = () => {}, onComplete = () => {} } = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.soundFX = soundFX;
    this.onStarEarned = onStarEarned;
    this.onComplete = onComplete;

    this.rafId = null;
    this.bubbles = [];
    this.particles = [];
    this.hissEnergy = 0;
    this.smoothEnergy = 0;
    this.manualBoostUntil = 0;
    this.stars = 0;
    this.maxStars = 5;
    this.starFill = 0; // 0..1 per star
    this.spawnTimer = 0;
    this.lastTs = 0;
    this.running = false;
    this.completed = false;
    this.width = 640;
    this.height = 340;
    this.character = null;

    this._onResize = () => this.resize();
    this._onPointerDown = (ev) => {
      if (ev.button && ev.button !== 0) return;
      this.triggerManualBlow();
    };
  }

  setCharacter(charObj) {
    this.character = charObj || null;
  }

  start() {
    this.running = true;
    this.completed = false;
    this.stars = 0;
    this.starFill = 0;
    this.bubbles = [];
    this.particles = [];
    this.hissEnergy = 0;
    this.smoothEnergy = 0;
    this.lastTs = performance.now();
    this.resize();
    window.removeEventListener('resize', this._onResize);
    window.addEventListener('resize', this._onResize);
    this.canvas.removeEventListener('pointerdown', this._onPointerDown);
    this.canvas.addEventListener('pointerdown', this._onPointerDown);
    this._loop(this.lastTs);
  }

  stop() {
    this.running = false;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    window.removeEventListener('resize', this._onResize);
    this.canvas.removeEventListener('pointerdown', this._onPointerDown);
  }

  resize() {
    const rect = this.canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = rect.width;
    this.height = rect.height;
    this.canvas.width = Math.round(rect.width * dpr);
    this.canvas.height = Math.round(rect.height * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  setMicMetrics(metrics) {
    if (!metrics || metrics.muted) {
      this.hissEnergy = 0;
      return;
    }
    this.hissEnergy = metrics.isCrispS
      ? Math.max(metrics.sibilanceScore / 100, 0.72)
      : (metrics.sibilanceScore / 100) * 0.45;
  }

  triggerManualBlow() {
    this.manualBoostUntil = performance.now() + 520;
    this._spawnBubble(0.95);
    this.soundFX?.playBubblePop();
  }

  _spawnBubble(power = 0.8) {
    const colors = ['#38bdf8', '#34d399', '#fbbf24', '#f472b6', '#a78bfa'];
    const r = 14 + Math.random() * 18 * power;
    this.bubbles.push({
      x: 112,
      y: this.height * 0.56 + (Math.random() - 0.5) * 16,
      vx: 110 + Math.random() * 130 * power,
      vy: -35 - Math.random() * 55,
      r,
      color: colors[Math.floor(Math.random() * colors.length)],
      wobble: Math.random() * Math.PI * 2,
      life: 1,
    });
  }

  _popBubble(b) {
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + Math.random() * 0.5;
      this.particles.push({
        x: b.x,
        y: b.y,
        vx: Math.cos(a) * (60 + Math.random() * 70),
        vy: Math.sin(a) * (60 + Math.random() * 70),
        r: 3 + Math.random() * 3,
        color: b.color,
        life: 0.55,
      });
    }
  }

  _loop(ts) {
    if (!this.running) return;
    this.rafId = requestAnimationFrame((t) => this._loop(t));
    const dt = Math.min((ts - this.lastTs) / 1000, 0.05);
    this.lastTs = ts;

    const target = ts < this.manualBoostUntil ? 0.95 : this.hissEnergy;
    this.smoothEnergy += (target - this.smoothEnergy) * Math.min(1, dt * 10);

    if (this.smoothEnergy > 0.48) {
      this.spawnTimer += dt * (4 + this.smoothEnergy * 8);
      while (this.spawnTimer >= 1) {
        this.spawnTimer -= 1;
        this._spawnBubble(this.smoothEnergy);
      }
      if (!this.completed) {
        this.starFill += dt * (0.48 + this.smoothEnergy * 0.48);
        if (this.starFill >= 1) {
          this.starFill = 0;
          this.stars++;
          this.soundFX?.playCoinDrop(this.stars - 1);
          this.onStarEarned(this.stars);
          if (this.stars >= this.maxStars) {
            this.completed = true;
            this.soundFX?.playWordComplete();
            this.onComplete();
          }
        }
      }
    }

    // Update bubbles
    for (let i = this.bubbles.length - 1; i >= 0; i--) {
      const b = this.bubbles[i];
      b.wobble += dt * 4.5;
      b.x += b.vx * dt;
      b.y += b.vy * dt + Math.sin(b.wobble) * 18 * dt;
      b.vx *= Math.pow(0.88, dt);
      if (b.y < 20 || b.x > this.width - 18) {
        this._popBubble(b);
        this.bubbles.splice(i, 1);
      }
    }

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
      if (p.life <= 0) this.particles.splice(i, 1);
    }

    this._draw(ts);
  }

  _draw(ts) {
    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;

    // Sunny sky gradient
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#e0f2fe');
    sky.addColorStop(0.72, '#f0fdf4');
    sky.addColorStop(1, '#bbf7d0');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // Soft rolling hill
    ctx.fillStyle = '#86efac';
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.quadraticCurveTo(w * 0.25, h * 0.72, w * 0.55, h * 0.84);
    ctx.quadraticCurveTo(w * 0.82, h * 0.74, w, h * 0.86);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();

    // Soft floating clouds
    ctx.fillStyle = 'rgba(255,255,255,0.82)';
    const cShift = (ts * 0.012) % (w + 160);
    for (const cx of [140, 420]) {
      const x = ((cx + cShift) % (w + 160)) - 80;
      ctx.beginPath();
      ctx.arc(x, 56, 22, 0, Math.PI * 2);
      ctx.arc(x + 22, 48, 26, 0, Math.PI * 2);
      ctx.arc(x + 48, 56, 20, 0, Math.PI * 2);
      ctx.fill();
    }

    // Center air stream beam from Sammy's side
    const beamX = 104;
    const beamY = h * 0.56;
    if (this.smoothEnergy > 0.15) {
      const len = 80 + this.smoothEnergy * (w * 0.58);
      const beamGrad = ctx.createLinearGradient(beamX, beamY, beamX + len, beamY);
      beamGrad.addColorStop(0, `rgba(16, 185, 129, ${0.42 * this.smoothEnergy})`);
      beamGrad.addColorStop(0.5, `rgba(56, 189, 248, ${0.32 * this.smoothEnergy})`);
      beamGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = beamGrad;
      ctx.beginPath();
      ctx.moveTo(beamX, beamY - 10);
      ctx.lineTo(beamX + len, beamY - 46 * this.smoothEnergy);
      ctx.lineTo(beamX + len, beamY + 46 * this.smoothEnergy);
      ctx.lineTo(beamX, beamY + 10);
      ctx.closePath();
      ctx.fill();
    }

    // Cute mini buddy head emitter on left (themed to active character!)
    this._drawCharacterEmitter(ctx, 68, beamY, ts);

    // Bubbles
    for (const b of this.bubbles) {
      ctx.save();
      const grad = ctx.createRadialGradient(b.x - b.r * 0.3, b.y - b.r * 0.3, b.r * 0.1, b.x, b.y, b.r);
      grad.addColorStop(0, 'rgba(255,255,255,0.92)');
      grad.addColorStop(0.55, b.color + '55');
      grad.addColorStop(1, b.color + 'cc');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.85)';
      ctx.lineWidth = 2;
      ctx.stroke();
      // Specular gleam
      ctx.fillStyle = 'rgba(255,255,255,0.9)';
      ctx.beginPath();
      ctx.ellipse(b.x - b.r * 0.35, b.y - b.r * 0.35, b.r * 0.22, b.r * 0.12, -0.7, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Pop particles
    for (const p of this.particles) {
      ctx.globalAlpha = Math.max(0, p.life * 1.8);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Gentle prompt in bottom right if idle
    ctx.fillStyle = this.character?.palette?.stroke || '#065f46';
    ctx.font = '800 14px ui-rounded, system-ui, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(
      this.smoothEnergy > 0.48 ? 'Great center wind! Keep hissing!' : 'Make a long "ssssss" hiss!',
      w - 18,
      h - 16
    );
  }

  _drawCharacterEmitter(ctx, cx, cy, ts) {
    const ch = this.character;
    const id = ch?.id || 'sammy';
    const pal = ch?.palette || {};
    const blowR = 5 + this.smoothEnergy * 4;
    const mouthColor = this.smoothEnergy > 0.45 ? '#38bdf8' : '#f43f5e';

    ctx.save();
    ctx.translate(cx, cy);

    if (id === 'sunny') {
      // Sunny the Dino (teal + sunny orange dorsal plates)
      const primary = pal.primary || '#14b8a6';
      const secondary = pal.secondary || '#f97316';
      const stroke = pal.stroke || '#0f766e';
      // Dorsal plates along back of head
      ctx.fillStyle = secondary;
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 3;
      const plates = [
        [-28, -16, -22, -32, -10, -22],
        [-14, -24, -4, -42, 8, -26],
        [4, -26, 16, -38, 22, -20],
      ];
      for (const [x1, y1, x2, y2, x3, y3] of plates) {
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.lineTo(x3, y3);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      // Dino head
      ctx.fillStyle = primary;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.ellipse(0, 0, 38, 28, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Belly/chin patch
      ctx.fillStyle = pal.belly || '#fef3c7';
      ctx.beginPath();
      ctx.ellipse(10, 14, 20, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      // Eye
      this._drawEmitterEye(ctx, 10, -9, stroke);
      // Nostril
      ctx.fillStyle = stroke;
      ctx.beginPath();
      ctx.arc(27, -4, 2.5, 0, Math.PI * 2);
      ctx.fill();
      // Mouth blow circle
      ctx.fillStyle = mouthColor;
      ctx.beginPath();
      ctx.arc(33, 4, blowR, 0, Math.PI * 2);
      ctx.fill();
    } else if (id === 'sparky') {
      // Sparky the Dragon (sky blue + golden horns & wing fin)
      const primary = pal.primary || '#38bdf8';
      const secondary = pal.secondary || '#fbbf24';
      const stroke = pal.stroke || '#0369a1';
      // Golden wing behind head
      ctx.fillStyle = secondary;
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-26, 2);
      ctx.quadraticCurveTo(-48, -26, -32, -34);
      ctx.quadraticCurveTo(-18, -20, -14, -8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Cute golden horn
      ctx.beginPath();
      ctx.moveTo(-4, -24);
      ctx.lineTo(-10, -44);
      ctx.lineTo(10, -24);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Head
      ctx.fillStyle = primary;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.ellipse(0, 0, 38, 28, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Rosy cheek
      ctx.fillStyle = 'rgba(251, 113, 133, 0.5)';
      ctx.beginPath();
      ctx.ellipse(10, 8, 8, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      this._drawEmitterEye(ctx, 10, -9, stroke);
      ctx.fillStyle = mouthColor;
      ctx.beginPath();
      ctx.arc(33, 3, blowR, 0, Math.PI * 2);
      ctx.fill();
    } else if (id === 'socks') {
      // Socks the Kitty (warm ginger/peach + white muzzle & whiskers)
      const primary = pal.primary || '#fb923c';
      const secondary = pal.secondary || '#ffffff';
      const stroke = pal.stroke || '#c2410c';
      // Pointy cat ears
      ctx.fillStyle = primary;
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 3.5;
      for (const [ex1, ey1, tx, ty, ex2, ey2] of [
        [-22, -16, -26, -40, -6, -26],
        [-2, -26, 12, -40, 20, -18],
      ]) {
        ctx.beginPath();
        ctx.moveTo(ex1, ey1);
        ctx.lineTo(tx, ty);
        ctx.lineTo(ex2, ey2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Inner pink ear
        ctx.fillStyle = '#fda4af';
        ctx.beginPath();
        ctx.moveTo((ex1 + tx) * 0.5, (ey1 + ty) * 0.5 + 3);
        ctx.lineTo(tx * 0.85 + ((ex1 + ex2) * 0.5) * 0.15, ty + 8);
        ctx.lineTo((ex2 + tx) * 0.5, (ey2 + ty) * 0.5 + 3);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = primary;
      }
      // Head
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.ellipse(0, 0, 36, 30, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // White muzzle patch
      ctx.fillStyle = secondary;
      ctx.beginPath();
      ctx.ellipse(22, 6, 14, 12, 0, 0, Math.PI * 2);
      ctx.fill();
      // Whiskers
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(14, 4);
      ctx.lineTo(-4, 0);
      ctx.moveTo(14, 9);
      ctx.lineTo(-4, 12);
      ctx.stroke();
      this._drawEmitterEye(ctx, 8, -10, stroke);
      // Blow mouth
      ctx.fillStyle = mouthColor;
      ctx.beginPath();
      ctx.arc(32, 4, blowR, 0, Math.PI * 2);
      ctx.fill();
    } else if (id === 'splash') {
      // Splash the Shark (ocean blue + white belly + dorsal fin + teeth)
      const primary = pal.primary || '#0284c7';
      const belly = pal.belly || '#f8fafc';
      const stroke = pal.stroke || '#0c4a6e';
      // Dorsal fin
      ctx.fillStyle = primary;
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(-22, -20);
      ctx.quadraticCurveTo(-18, -46, -2, -38);
      ctx.quadraticCurveTo(-2, -26, 6, -24);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Shark head
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.ellipse(0, 0, 40, 28, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // White lower belly/jaw
      ctx.fillStyle = belly;
      ctx.beginPath();
      ctx.ellipse(6, 14, 28, 11, 0, 0, Math.PI * 2);
      ctx.fill();
      // Gill marks
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 2.4;
      for (const gx of [-18, -12]) {
        ctx.beginPath();
        ctx.arc(gx, 2, 7, -0.7, 0.7);
        ctx.stroke();
      }
      this._drawEmitterEye(ctx, 10, -10, stroke);
      // Cute tooth triangles
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(22, 6);
      ctx.lineTo(26, 12);
      ctx.lineTo(30, 6);
      ctx.closePath();
      ctx.fill();
      // Blow mouth
      ctx.fillStyle = mouthColor;
      ctx.beginPath();
      ctx.arc(34, 3, blowR, 0, Math.PI * 2);
      ctx.fill();
    } else if (id === 'scoot') {
      // Scoot the Robot (mint/silver + bouncing antenna & glowing visor)
      const primary = pal.primary || '#34d399';
      const secondary = pal.secondary || '#64748b';
      const stroke = pal.stroke || '#334155';
      const bob = Math.sin(ts * 0.008) * 2.5;
      // Antenna stem + glowing bulb
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(-2, -26);
      ctx.lineTo(-2, -40 + bob);
      ctx.stroke();
      ctx.fillStyle = this.smoothEnergy > 0.45 ? '#38bdf8' : '#fbbf24';
      ctx.beginPath();
      ctx.arc(-2, -43 + bob, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Ear bolt
      ctx.fillStyle = secondary;
      ctx.beginPath();
      ctx.arc(-30, 0, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Rounded square robot head
      ctx.fillStyle = primary;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.roundRect(-30, -26, 62, 52, 16);
      ctx.fill();
      ctx.stroke();
      // Silver visor panel
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.roundRect(-12, -16, 36, 18, 8);
      ctx.fill();
      // Glowing cyan eye
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(11, -7, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#e0f2fe';
      ctx.beginPath();
      ctx.arc(13, -9, 2.2, 0, Math.PI * 2);
      ctx.fill();
      // Speaker/blow port
      ctx.fillStyle = this.smoothEnergy > 0.45 ? '#38bdf8' : '#fbbf24';
      ctx.beginPath();
      ctx.arc(32, 6, blowR, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else {
      // Sammy the Snake (default)
      const primary = pal.primary || '#10b981';
      const stroke = pal.stroke || '#065f46';
      ctx.fillStyle = primary;
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.ellipse(0, 0, 38, 30, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Subtle yellow chin highlight
      ctx.fillStyle = pal.belly || '#fef08a';
      ctx.beginPath();
      ctx.ellipse(6, 17, 18, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      this._drawEmitterEye(ctx, 8, -10, stroke);
      // Smile + center blow circle
      ctx.fillStyle = mouthColor;
      ctx.beginPath();
      ctx.arc(32, 2, blowR, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  _drawEmitterEye(ctx, x, y, stroke) {
    ctx.fillStyle = '#fff';
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x, y, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(x + 2, y, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(x + 3.5, y - 1.5, 1.5, 0, Math.PI * 2);
    ctx.fill();
  }
}
