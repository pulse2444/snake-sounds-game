// Physics-driven Magnetic Wand Reward Canvas!
// Completed word cards lie on a sunny wooden table with colorful translucent
// magnetic coins sitting on them. Drag/move the chunky magnet wand to pick up
// every coin in a rattling clumped cluster, then drop them into the Treasure Chest!

import { COIN_COLORS } from './words.js';

export class MagneticWandGame {
  constructor(canvas, { soundFX, onAllCollected = () => {}, onChestComplete = () => {} } = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.soundFX = soundFX;
    this.onAllCollected = onAllCollected;
    this.onChestComplete = onChestComplete;

    this.rafId = null;
    this.running = false;
    this.width = 960;
    this.height = 560;
    this.lastTs = 0;

    this.cards = [];      // { wordObj, img, x, y, w, h }
    this.coins = [];      // { x, y, vx, vy, r, color, state: 'table'|'wand'|'falling'|'chest', ox, oy, rot, vrot, wiggle }
    this.sparks = [];
    this.confetti = [];
    this.loadedImgs = new Map();

    // Pointer & magnetic wand state
    this.wand = { x: 480, y: 120, tx: 480, ty: 120, vx: 0, vy: 0, angle: -0.35 };
    this.chest = { x: 480, y: 480, w: 154, h: 100, open: 0, bounce: 0 };

    this.phase = 'pickup'; // 'pickup' | 'toChest' | 'dropping' | 'done'
    this.collectedCount = 0;
    this.totalCoins = 0;
    this.dropTimer = 0;
    this.doneEmitted = false;
    this.pointerActive = false;

    this._onPointerMove = this._handlePointerMove.bind(this);
    this._onPointerDown = this._handlePointerDown.bind(this);
    this._onResize = () => this.resize(true);
  }

  start({ roundWords, coinsPerWord = 5 }) {
    this.stop();
    this.running = true;
    this.phase = 'pickup';
    this.collectedCount = 0;
    this.doneEmitted = false;
    this.dropTimer = 0;
    this.sparks = [];
    this.confetti = [];
    this.coins = [];
    this.cards = [];
    this.roundWords = roundWords;
    this.coinsPerWord = coinsPerWord;
    this.totalCoins = roundWords.length * coinsPerWord;

    this._preloadImages(roundWords);
    this.resize(false);
    this._layoutBoard();

    this.wand.x = this.width * 0.5;
    this.wand.y = Math.max(195, this.height * 0.25);
    this.wand.tx = this.wand.x;
    this.wand.ty = this.wand.y;
    this.chest.open = 0;
    this.chest.bounce = 0;

    this.canvas.addEventListener('pointermove', this._onPointerMove);
    this.canvas.addEventListener('pointerdown', this._onPointerDown);
    window.addEventListener('resize', this._onResize);

    this.lastTs = performance.now();
    this._loop(this.lastTs);
  }

  stop() {
    this.running = false;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.canvas.removeEventListener('pointermove', this._onPointerMove);
    this.canvas.removeEventListener('pointerdown', this._onPointerDown);
    window.removeEventListener('resize', this._onResize);
  }

  _preloadImages(roundWords) {
    roundWords.forEach((w) => {
      if (this.loadedImgs.has(w.image)) return;
      const img = new Image();
      img.src = w.image;
      this.loadedImgs.set(w.image, img);
    });
  }

  resize(relayout = true) {
    const rect = this.canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = rect.width;
    this.height = rect.height;
    this.canvas.width = Math.round(rect.width * dpr);
    this.canvas.height = Math.round(rect.height * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    this.chest.x = this.width * 0.5;
    this.chest.y = this.height - 76;

    if (relayout && this.roundWords) {
      this._layoutBoard(true);
    }
  }

  _layoutBoard(preserveStates = false) {
    const n = this.roundWords.length;
    const isPortraitGrid = this.width < 600 && n >= 3;

    if (isPortraitGrid) {
      const padX = 16;
      const topPad = 94;
      const bottomReserve = 138;
      const gapX = 12;
      const gapY = 12;
      const cols = 2;
      const rows = Math.ceil(n / cols);
      const availW = Math.max(240, this.width - padX * 2);
      const availH = Math.max(200, this.height - topPad - bottomReserve);
      const cardW = Math.min(185, (availW - gapX) / cols);
      const cardH = Math.max(88, Math.min((availH - gapY * (rows - 1)) / rows, cardW * 1.18, 195));
      const gridH = rows * cardH + (rows - 1) * gapY;
      const startY = topPad + Math.max(0, (availH - gridH) * 0.42);

      this.cards = this.roundWords.map((w, idx) => {
        const row = Math.floor(idx / cols);
        const col = idx % cols;
        const itemsInRow = row === rows - 1 ? n - row * cols : cols;
        const rowW = itemsInRow * cardW + (itemsInRow - 1) * gapX;
        const rowStartX = (this.width - rowW) * 0.5;
        return {
          wordObj: w,
          img: this.loadedImgs.get(w.image),
          x: rowStartX + col * (cardW + gapX),
          y: startY + row * (cardH + gapY),
          w: cardW,
          h: cardH,
        };
      });
    } else {
      const narrow = this.width < 560;
      const padX = narrow ? 16 : 28;
      const topPad = narrow ? 94 : 76;
      const bottomReserve = 148;
      const availW = Math.max(260, this.width - padX * 2);
      const availH = Math.max(200, this.height - topPad - bottomReserve);

      const gap = narrow ? 14 : 22;
      const cardW = Math.min(220, (availW - gap * (n - 1)) / n);
      const cardH = Math.min(availH, cardW * 1.24, 270);
      const totalW = n * cardW + (n - 1) * gap;
      const startX = (this.width - totalW) * 0.5;
      const startY = topPad + (availH - cardH) * 0.42;

      this.cards = this.roundWords.map((w, idx) => ({
        wordObj: w,
        img: this.loadedImgs.get(w.image),
        x: startX + idx * (cardW + gap),
        y: startY,
        w: cardW,
        h: cardH,
      }));
    }

    const coinR = Math.max(15, Math.min(22, this.cards[0].w * 0.115));

    if (!preserveStates) {
      this.coins = [];
      let ci = 0;
      this.cards.forEach((card, cardIdx) => {
        for (let i = 0; i < this.coinsPerWord; i++) {
          const pos = this._coinSlotOnCard(card, i, this.coinsPerWord);
          const color = COIN_COLORS[(i + cardIdx) % COIN_COLORS.length];
          this.coins.push({
            id: ci++,
            x: pos.x,
            y: pos.y,
            homeX: pos.x,
            homeY: pos.y,
            vx: 0,
            vy: 0,
            r: coinR,
            color,
            state: 'table',
            ox: (Math.random() - 0.5) * 18,
            oy: 18 + Math.random() * 14,
            rot: (Math.random() - 0.5) * 0.6,
            vrot: 0,
            wiggle: Math.random() * Math.PI * 2,
          });
        }
      });
    } else {
      let ci = 0;
      this.cards.forEach((card) => {
        for (let i = 0; i < this.coinsPerWord; i++) {
          const coin = this.coins[ci++];
          if (!coin) continue;
          const pos = this._coinSlotOnCard(card, i, this.coinsPerWord);
          coin.homeX = pos.x;
          coin.homeY = pos.y;
          coin.r = coinR;
          if (coin.state === 'table') {
            coin.x = pos.x;
            coin.y = pos.y;
          }
        }
      });
    }
  }

  _coinSlotOnCard(card, i, count) {
    // Spread coins playfully across the lower/center area of each card like real coins placed on cards
    const cx = card.x + card.w * 0.5;
    const cy = card.y + card.h * 0.52;
    if (count === 3) {
      const pts = [
        [-card.w * 0.22, card.h * 0.08],
        [0, -card.h * 0.06],
        [card.w * 0.22, card.h * 0.08],
      ];
      return { x: cx + pts[i][0], y: cy + pts[i][1] };
    }
    const pts = [
      [-card.w * 0.24, -card.h * 0.14],
      [card.w * 0.23, -card.h * 0.10],
      [0, card.h * 0.02],
      [-card.w * 0.22, card.h * 0.18],
      [card.w * 0.22, card.h * 0.17],
    ];
    const p = pts[i % pts.length];
    return { x: cx + p[0], y: cy + p[1] };
  }

  _getCanvasCoords(ev) {
    const rect = this.canvas.getBoundingClientRect();
    return { x: ev.clientX - rect.left, y: ev.clientY - rect.top };
  }

  _handlePointerMove(ev) {
    const p = this._getCanvasCoords(ev);
    this.wand.tx = p.x;
    this.wand.ty = ev.pointerType === 'touch' ? Math.max(54, p.y - 44) : p.y;
    this.pointerActive = true;
  }

  _handlePointerDown(ev) {
    try {
      this.canvas.setPointerCapture?.(ev.pointerId);
    } catch {}
    const p = this._getCanvasCoords(ev);
    this.wand.tx = p.x;
    this.wand.ty = ev.pointerType === 'touch' ? Math.max(54, p.y - 44) : p.y;
    this.pointerActive = true;
    // If all coins are collected and child taps directly on the chest, trigger drop immediately!
    if (this.phase === 'toChest') {
      const dx = p.x - this.chest.x;
      const dy = p.y - this.chest.y;
      if (Math.abs(dx) < this.chest.w * 0.7 && Math.abs(dy) < this.chest.h * 0.85) {
        this._startChestDrop();
      }
    }
  }

  // Public helper for keyboard/accessibility: scoop up next coin or drop into chest
  triggerChestDrop() {
    if (this.phase === 'toChest') {
      this._startChestDrop();
    }
  }

  _spawnSparks(x, y, color, count = 8) {
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + Math.random() * 0.5;
      const sp = 70 + Math.random() * 120;
      this.sparks.push({
        x, y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 20,
        r: 3 + Math.random() * 4,
        color,
        life: 0.45 + Math.random() * 0.25,
      });
    }
  }

  _spawnConfetti(count = 95) {
    const colors = ['#f43f5e', '#fbbf24', '#10b981', '#0ea5e9', '#8b5cf6', '#fb7185', '#fde047'];
    for (let i = 0; i < count; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      this.confetti.push({
        x: this.chest.x + side * (30 + Math.random() * 40),
        y: this.chest.y - 35,
        vx: side * (60 + Math.random() * 240) + (Math.random() - 0.5) * 160,
        vy: -320 - Math.random() * 260,
        w: 8 + Math.random() * 8,
        h: 6 + Math.random() * 7,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 10,
        color: colors[i % colors.length],
        life: 2.2 + Math.random() * 1.4,
      });
    }
  }

  _startChestDrop() {
    if (this.phase === 'dropping' || this.phase === 'done') return;
    this.phase = 'dropping';
    this.dropTimer = 0;
    this.soundFX?.playChestDrop();
    this._spawnConfetti(110);

    this.coins.forEach((c, idx) => {
      c.state = 'falling';
      c.vx = (this.chest.x - c.x) * (1.8 + Math.random() * 1.4) + (Math.random() - 0.5) * 110;
      c.vy = -120 - Math.random() * 160 - (idx % 4) * 20;
    });
  }

  _update(dt, ts) {
    // Smooth wand tracking
    const prevX = this.wand.x;
    const prevY = this.wand.y;
    const follow = Math.min(1, dt * 16);
    this.wand.x += (this.wand.tx - this.wand.x) * follow;
    this.wand.y += (this.wand.ty - this.wand.y) * follow;
    this.wand.vx = (this.wand.x - prevX) / Math.max(dt, 0.001);
    this.wand.vy = (this.wand.y - prevY) / Math.max(dt, 0.001);
    const targetAngle = Math.max(-0.65, Math.min(0.15, -0.35 + this.wand.vx * 0.00045));
    this.wand.angle += (targetAngle - this.wand.angle) * Math.min(1, dt * 10);

    const tipX = this.wand.x;
    const tipY = this.wand.y;

    // Update coins
    const wandCoins = [];
    for (const c of this.coins) {
      c.wiggle += dt * 7;

      if (c.state === 'table') {
        const dx = tipX - c.x;
        const dy = tipY - c.y;
        const dist = Math.hypot(dx, dy);

        // Magnetic pull within 125px
        if (dist < 125) {
          const pull = (1 - dist / 125) * 1800 + 260;
          const nx = dist > 1 ? dx / dist : 0;
          const ny = dist > 1 ? dy / dist : -1;
          c.vx += nx * pull * dt;
          c.vy += ny * pull * dt;
          c.x += c.vx * dt;
          c.y += c.vy * dt;
          c.vx *= Math.pow(0.25, dt);
          c.vy *= Math.pow(0.25, dt);

          if (dist < c.r + 36) {
            c.state = 'wand';
            this.collectedCount++;
            // Assign neat dangling cluster offset below the wand tip
            const angle = Math.PI * 0.5 + (Math.random() - 0.5) * 1.45;
            const ring = 14 + Math.min(48, Math.floor((this.collectedCount - 1) / 3) * 16) + Math.random() * 10;
            c.ox = Math.cos(angle) * ring * 1.25;
            c.oy = Math.sin(angle) * ring * 0.85 + 8;
            this.soundFX?.playWandPickup(this.collectedCount);
            this._spawnSparks(c.x, c.y, c.color.light, 9);
            if (this.collectedCount >= this.totalCoins && this.phase === 'pickup') {
              this.phase = 'toChest';
              this.chest.bounce = 1;
              this.onAllCollected();
            }
          }
        } else {
          // Ease back to resting spot on card
          c.x += (c.homeX - c.x) * Math.min(1, dt * 8);
          c.y += (c.homeY - c.y) * Math.min(1, dt * 8);
          c.vx *= 0.8;
          c.vy *= 0.8;
        }
      } else if (c.state === 'wand') {
        wandCoins.push(c);
        const goalX = tipX + c.ox;
        const goalY = tipY + c.oy;
        const spring = 190;
        const damping = 0.004;
        c.vx += (goalX - c.x) * spring * dt;
        c.vy += (goalY - c.y) * spring * dt;
        c.vx *= Math.pow(damping, dt);
        c.vy *= Math.pow(damping, dt);
        c.x += c.vx * dt;
        c.y += c.vy * dt;
        c.rot += (this.wand.vx * 0.0005 - c.rot) * Math.min(1, dt * 8);
      } else if (c.state === 'falling') {
        c.vy += 980 * dt;
        c.x += c.vx * dt;
        c.y += c.vy * dt;
        c.rot += dt * 7;
        if (c.y >= this.chest.y - 6) {
          c.state = 'chest';
          c.y = this.chest.y - 4 + (Math.random() - 0.5) * 10;
          this._spawnSparks(c.x, c.y, '#fde047', 4);
        }
      }
    }

    // Simple soft circle separation between coins clumped on the wand
    for (let i = 0; i < wandCoins.length; i++) {
      for (let j = i + 1; j < wandCoins.length; j++) {
        const a = wandCoins[i];
        const b = wandCoins[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const d = Math.hypot(dx, dy);
        const minDist = a.r + b.r - 5;
        if (d > 0.1 && d < minDist) {
          const push = (minDist - d) * 0.5;
          const nx = dx / d;
          const ny = dy / d;
          a.x -= nx * push;
          a.y -= ny * push;
          b.x += nx * push;
          b.y += ny * push;
        }
      }
    }

    // Chest animation & automatic drop detection when wand hovers over chest
    const targetOpen = this.phase === 'toChest' || this.phase === 'dropping' ? 1 : this.phase === 'done' ? 0.85 : 0;
    this.chest.open += (targetOpen - this.chest.open) * Math.min(1, dt * 6);
    if (this.chest.bounce > 0) this.chest.bounce = Math.max(0, this.chest.bounce - dt * 2.2);

    if (this.phase === 'toChest') {
      const distChest = Math.hypot(tipX - this.chest.x, tipY - (this.chest.y - 20));
      if (distChest < 96) {
        this._startChestDrop();
      }
    }

    if (this.phase === 'dropping') {
      this.dropTimer += dt;
      if (this.dropTimer > 1.2 && !this.doneEmitted) {
        this.phase = 'done';
        this.doneEmitted = true;
        this.onChestComplete();
      }
    }

    // Sparks
    for (let i = this.sparks.length - 1; i >= 0; i--) {
      const s = this.sparks[i];
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.vy += 240 * dt;
      s.life -= dt;
      if (s.life <= 0) this.sparks.splice(i, 1);
    }

    // Confetti
    for (let i = this.confetti.length - 1; i >= 0; i--) {
      const f = this.confetti[i];
      f.vy += 520 * dt;
      f.vx *= Math.pow(0.6, dt);
      f.x += f.vx * dt;
      f.y += f.vy * dt;
      f.rot += f.vrot * dt;
      f.life -= dt;
      if (f.life <= 0 || f.y > this.height + 40) this.confetti.splice(i, 1);
    }
  }

  _draw(ts) {
    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;

    // 1. Cozy sunlit wooden tabletop background
    const wood = ctx.createLinearGradient(0, 0, 0, h);
    wood.addColorStop(0, '#fef3c7');
    wood.addColorStop(0.55, '#fde68a');
    wood.addColorStop(1, '#fcd34d');
    ctx.fillStyle = wood;
    ctx.fillRect(0, 0, w, h);

    // Subtle wood plank stripes
    ctx.strokeStyle = 'rgba(180, 83, 9, 0.08)';
    ctx.lineWidth = 2;
    for (let y = 48; y < h; y += 64) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Soft top vignette glow
    const glow = ctx.createRadialGradient(w * 0.5, h * 0.35, 30, w * 0.5, h * 0.45, Math.max(w, h) * 0.7);
    glow.addColorStop(0, 'rgba(255, 255, 255, 0.52)');
    glow.addColorStop(1, 'rgba(217, 119, 6, 0.14)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    // 2. Top status banner (responsive & clear of ← Home on narrow screens)
    const narrow = w < 560;
    const bannerFontSize = narrow
      ? Math.max(15, Math.min(18, Math.round(w * 0.042)))
      : w < 860
        ? 18
        : 22;
    const bannerY = narrow ? 72 : 42;
    ctx.textAlign = 'center';
    ctx.fillStyle = '#78350f';
    ctx.font = `900 ${bannerFontSize}px ui-rounded, system-ui, sans-serif`;
    const msg = narrow
      ? this.phase === 'pickup'
        ? `Grab the coins! (${this.collectedCount}/${this.totalCoins})`
        : this.phase === 'toChest'
          ? 'Bring coins to the chest!'
          : 'Treasure collected!'
      : this.phase === 'pickup'
        ? `Wave the Magnetic Wand to pick up the coins! (${this.collectedCount}/${this.totalCoins})`
        : this.phase === 'toChest'
          ? 'Amazing! Bring your coins to the Treasure Chest!'
          : 'You did it! Treasure collected!';
    ctx.fillText(msg, w * 0.5, bannerY, Math.max(200, w - (narrow ? 28 : 220)));

    // 3. Draw the completed word cards on the tabletop
    for (const card of this.cards) {
      ctx.save();
      ctx.shadowColor = 'rgba(120, 53, 15, 0.16)';
      ctx.shadowBlur = 16;
      ctx.shadowOffsetY = 8;
      this._roundRect(ctx, card.x, card.y, card.w, card.h, 22);
      ctx.fillStyle = '#fffdf7';
      ctx.fill();
      ctx.restore();

      ctx.lineWidth = 3.5;
      ctx.strokeStyle = '#fbbf24';
      this._roundRect(ctx, card.x, card.y, card.w, card.h, 22);
      ctx.stroke();

      // Word illustration
      const labelPad = Math.max(28, Math.round(card.h * 0.22));
      if (card.img && card.img.complete && card.img.naturalWidth > 0) {
        const iw = card.w * 0.78;
        const ih = Math.max(40, Math.min(card.h * 0.68, card.h - labelPad - 10));
        ctx.save();
        ctx.globalAlpha = 0.85;
        ctx.drawImage(card.img, card.x + (card.w - iw) * 0.5, card.y + 10, iw, ih);
        ctx.restore();
      }

      // Word label
      const labelSize = Math.max(14, Math.round(card.w * 0.14));
      ctx.fillStyle = '#1e293b';
      ctx.font = `900 ${labelSize}px ui-rounded, system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText(card.wordObj.word, card.x + card.w * 0.5, card.y + card.h - Math.max(10, Math.round(card.h * 0.085)), card.w - 14);
    }

    // 4. Draw magnetic attraction arcs for nearby table coins
    for (const c of this.coins) {
      if (c.state !== 'table') continue;
      const d = Math.hypot(this.wand.x - c.x, this.wand.y - c.y);
      if (d < 165) {
        ctx.save();
        ctx.strokeStyle = `rgba(14, 165, 233, ${(1 - d / 165) * 0.65})`;
        ctx.lineWidth = 2.5;
        ctx.setLineDash([6, 6]);
        ctx.beginPath();
        ctx.moveTo(c.x, c.y);
        ctx.lineTo(this.wand.x, this.wand.y);
        ctx.stroke();
        ctx.restore();
      }
    }

    // 5. Draw Treasure Chest at bottom-center
    this._drawChest(ctx, ts);

    // 6. Draw coins on the table
    for (const c of this.coins) {
      if (c.state === 'table') {
        const d = Math.hypot(this.wand.x - c.x, this.wand.y - c.y);
        const jx = d < 165 ? Math.sin(c.wiggle * 3) * (1 - d / 165) * 3.5 : 0;
        this._drawCoin(ctx, c.x + jx, c.y, c.r, c.color, c.rot);
      }
    }

    // 7. Draw falling coins
    for (const c of this.coins) {
      if (c.state === 'falling') {
        this._drawCoin(ctx, c.x, c.y, c.r, c.color, c.rot);
      }
    }

    // 8. Draw wand magnetic rings + handle + clustered coins
    if (this.phase !== 'done') {
      this._drawWand(ctx, ts);
    }
    for (const c of this.coins) {
      if (c.state === 'wand') {
        this._drawCoin(ctx, c.x, c.y, c.r, c.color, c.rot);
      }
    }

    // 9. Sparks
    for (const s of this.sparks) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, s.life * 2);
      ctx.fillStyle = s.color;
      this._drawStar(ctx, s.x, s.y, 4, s.r, s.r * 0.42);
      ctx.fill();
      ctx.restore();
    }

    // 10. Confetti
    for (const f of this.confetti) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, f.life));
      ctx.translate(f.x, f.y);
      ctx.rotate(f.rot);
      ctx.fillStyle = f.color;
      ctx.fillRect(-f.w * 0.5, -f.h * 0.5, f.w, f.h);
      ctx.restore();
    }
  }

  _drawCoin(ctx, x, y, r, color, rot) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);

    // Shadow
    ctx.fillStyle = 'rgba(15, 23, 42, 0.2)';
    ctx.beginPath();
    ctx.arc(1.5, 3.5, r, 0, Math.PI * 2);
    ctx.fill();

    // Metallic outer rim
    ctx.fillStyle = color.rim;
    ctx.strokeStyle = color.dark;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Translucent jewel center (like real magnetic bingo chips!)
    const grad = ctx.createRadialGradient(-r * 0.3, -r * 0.3, 1, 0, 0, r * 0.8);
    grad.addColorStop(0, color.light);
    grad.addColorStop(0.65, color.fill);
    grad.addColorStop(1, color.dark);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.78, 0, Math.PI * 2);
    ctx.fill();

    // Center star
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    this._drawStar(ctx, 0, 0, 5, r * 0.4, r * 0.18);
    ctx.fill();

    // Glossy crescent highlight
    ctx.fillStyle = 'rgba(255,255,255,0.52)';
    ctx.beginPath();
    ctx.ellipse(-r * 0.22, -r * 0.32, r * 0.32, r * 0.14, -0.45, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  _drawWand(ctx, ts) {
    const x = this.wand.x;
    const y = this.wand.y;

    // Pulsing magnetic field rings
    const pulse = (ts * 0.0022) % 1;
    ctx.save();
    ctx.strokeStyle = `rgba(14, 165, 233, ${(1 - pulse) * 0.42})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x, y, 26 + pulse * 52, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Chunky kid-friendly magnetic wand handle
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(this.wand.angle);

    // Handle extending up-right so tip stays clear
    ctx.shadowColor = 'rgba(15, 23, 42, 0.22)';
    ctx.shadowBlur = 12;
    ctx.shadowOffsetY = 5;

    ctx.fillStyle = '#0ea5e9';
    ctx.strokeStyle = '#0369a1';
    ctx.lineWidth = 3.5;
    this._roundRect(ctx, -16, -124, 32, 128, 16);
    ctx.fill();
    ctx.stroke();

    // Fun grip stripes
    ctx.fillStyle = '#7dd3fc';
    this._roundRect(ctx, -10, -110, 20, 12, 6);
    ctx.fill();
    this._roundRect(ctx, -10, -90, 20, 12, 6);
    ctx.fill();

    // Magnet tip collar (silver/gold cap)
    ctx.fillStyle = '#f43f5e';
    ctx.strokeStyle = '#9f1239';
    ctx.lineWidth = 3.2;
    this._roundRect(ctx, -20, -24, 40, 34, 12);
    ctx.fill();
    ctx.stroke();

    // White star emblem on magnet tip
    ctx.fillStyle = '#fef08a';
    this._drawStar(ctx, 0, -7, 5, 11, 5);
    ctx.fill();

    ctx.restore();
  }

  _drawChest(ctx, ts) {
    const cx = this.chest.x;
    const cy = this.chest.y;
    const cw = this.chest.w;
    const ch = 76;
    const bounceOffset = this.phase === 'toChest' ? Math.abs(Math.sin(ts * 0.006)) * -10 : 0;

    ctx.save();
    ctx.translate(cx, cy + bounceOffset);

    // Glowing halo when ready for coins!
    if (this.phase === 'toChest') {
      const glow = ctx.createRadialGradient(0, -10, 16, 0, -10, 115);
      glow.addColorStop(0, 'rgba(250, 204, 21, 0.72)');
      glow.addColorStop(1, 'rgba(250, 204, 21, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, -10, 115, 0, Math.PI * 2);
      ctx.fill();
    }

    // Chest shadow
    ctx.fillStyle = 'rgba(120, 53, 15, 0.25)';
    ctx.beginPath();
    ctx.ellipse(0, ch * 0.52, cw * 0.55, 12, 0, 0, Math.PI * 2);
    ctx.fill();

    // Open lid behind box
    if (this.chest.open > 0.05) {
      ctx.save();
      ctx.translate(0, -ch * 0.32);
      ctx.scale(1, 0.35 + this.chest.open * 0.65);
      ctx.fillStyle = '#92400e';
      ctx.strokeStyle = '#451a03';
      ctx.lineWidth = 3.5;
      this._roundRect(ctx, -cw * 0.5, -44, cw, 46, 16);
      ctx.fill();
      ctx.stroke();
      // Golden shimmer inside open chest
      ctx.fillStyle = '#fde047';
      ctx.fillRect(-cw * 0.42, -16, cw * 0.84, 16);
      ctx.restore();
    }

    // Chest front base
    ctx.fillStyle = '#b45309';
    ctx.strokeStyle = '#451a03';
    ctx.lineWidth = 3.5;
    this._roundRect(ctx, -cw * 0.5, -ch * 0.4, cw, ch * 0.85, 14);
    ctx.fill();
    ctx.stroke();

    // Gold bands
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(-cw * 0.32, -ch * 0.4, 14, ch * 0.85);
    ctx.fillRect(cw * 0.32 - 14, -ch * 0.4, 14, ch * 0.85);

    // Front brass lock
    ctx.fillStyle = '#fde047';
    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 2.8;
    this._roundRect(ctx, -15, -14, 30, 26, 7);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#78350f';
    ctx.beginPath();
    ctx.arc(0, -3, 4.5, 0, Math.PI * 2);
    ctx.fill();

    // Closed lid overlay
    if (this.chest.open < 0.25) {
      ctx.fillStyle = '#d97706';
      ctx.strokeStyle = '#451a03';
      ctx.lineWidth = 3.5;
      this._roundRect(ctx, -cw * 0.52, -ch * 0.56, cw * 1.04, 28, 12);
      ctx.fill();
      ctx.stroke();
    }

    // Label below
    ctx.fillStyle = '#78350f';
    ctx.font = '800 13px ui-rounded, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(this.phase === 'toChest' ? 'DROP HERE!' : 'TREASURE CHEST', 0, ch * 0.62);

    ctx.restore();
  }

  _roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  _drawStar(ctx, cx, cy, spikes, outerR, innerR) {
    let rot = (Math.PI / 2) * 3;
    const step = Math.PI / spikes;
    ctx.beginPath();
    ctx.moveTo(cx, cy - outerR);
    for (let i = 0; i < spikes; i++) {
      ctx.lineTo(cx + Math.cos(rot) * outerR, cy + Math.sin(rot) * outerR);
      rot += step;
      ctx.lineTo(cx + Math.cos(rot) * innerR, cy + Math.sin(rot) * innerR);
      rot += step;
    }
    ctx.closePath();
  }

  _loop(ts) {
    if (!this.running) return;
    this.rafId = requestAnimationFrame((t) => this._loop(t));
    const dt = Math.min((ts - this.lastTs) / 1000, 0.05);
    this.lastTs = ts;
    this._update(dt, ts);
    this._draw(ts);
  }
}
