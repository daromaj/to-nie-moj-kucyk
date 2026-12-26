// Silnik efektów wizualnych 60 FPS (Canvas + Web Animations API)
// Zero zużycia CPU w spoczynku (pętla rAF zatrzymuje się, gdy brak cząsteczek).
// W pełni szanuje prefers-reduced-motion!

(function () {
  const reducedMotionQuery = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
  function prefersReduced() {
    return !!(reducedMotionQuery && reducedMotionQuery.matches);
  }

  class LabFX {
    constructor() {
      this.canvas = document.getElementById('fx-canvas');
      this.ctx = this.canvas ? this.canvas.getContext('2d') : null;
      this.particles = [];
      this.rings = [];
      this.rafId = null;
      this.lastTime = 0;
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.resize();
      window.addEventListener('resize', () => this.resize());
      window.addEventListener('orientationchange', () => setTimeout(() => this.resize(), 120));
      if (window.visualViewport) {
        window.visualViewport.addEventListener('resize', () => this.resize());
      }
    }

    isReduced() {
      return prefersReduced();
    }

    resize() {
      if (!this.canvas || !this.ctx) return;
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.w = window.innerWidth;
      this.h = window.innerHeight;
      this.canvas.width = Math.round(this.w * this.dpr);
      this.canvas.height = Math.round(this.h * this.dpr);
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    }

    _ensureLoop() {
      if (this.rafId || !this.ctx || prefersReduced()) return;
      this.lastTime = performance.now();
      const tick = (now) => {
        const dt = Math.min(0.04, (now - this.lastTime) / 1000);
        this.lastTime = now;
        this._updateAndDraw(dt);
        if (this.particles.length > 0 || this.rings.length > 0) {
          this.rafId = requestAnimationFrame(tick);
        } else {
          this.ctx.clearRect(0, 0, this.w, this.h);
          this.rafId = null;
        }
      };
      this.rafId = requestAnimationFrame(tick);
    }

    _updateAndDraw(dt) {
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.w, this.h);

      // Rozchodzące się fale magii / pola siłowego
      for (let i = this.rings.length - 1; i >= 0; i--) {
        const r = this.rings[i];
        r.age += dt;
        if (r.age >= r.life) {
          this.rings.splice(i, 1);
          continue;
        }
        const t = r.age / r.life;
        const radius = r.r0 + (r.r1 - r.r0) * (1 - Math.pow(1 - t, 3));
        ctx.save();
        ctx.globalAlpha = (1 - t) * r.alpha;
        ctx.strokeStyle = r.color;
        ctx.lineWidth = r.width * (1 - t * 0.6);
        ctx.beginPath();
        ctx.arc(r.x, r.y, radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Cząsteczki (iskry, konfetti, kropelki galaretki, gwiazdki)
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.age += dt;
        if (p.age >= p.life) {
          this.particles.splice(i, 1);
          continue;
        }
        p.vy += p.gravity * dt;
        p.vx *= Math.pow(p.drag, dt * 60);
        p.vy *= Math.pow(p.drag, dt * 60);
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += p.vrot * dt;

        const alpha = 1 - Math.pow(p.age / p.life, 1.8);
        ctx.save();
        ctx.globalAlpha = Math.max(0, alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);

        if (p.shape === 'spark') {
          ctx.strokeStyle = p.color;
          ctx.lineWidth = p.size;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(-p.len * 0.5, 0);
          ctx.lineTo(p.len * 0.5, 0);
          ctx.stroke();
        } else if (p.shape === 'blob') {
          ctx.fillStyle = p.color;
          ctx.strokeStyle = '#0d0d0d';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 1.15, p.size * 0.85, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = 'rgba(255,255,255,0.65)';
          ctx.beginPath();
          ctx.arc(-p.size * 0.3, -p.size * 0.25, p.size * 0.28, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.shape === 'star') {
          ctx.fillStyle = p.color;
          ctx.strokeStyle = '#0d0d0d';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          for (let s = 0; s < 5; s++) {
            const ang = (s * 2 * Math.PI) / 5 - Math.PI / 2;
            const ang2 = ang + Math.PI / 5;
            ctx.lineTo(Math.cos(ang) * p.size, Math.sin(ang) * p.size);
            ctx.lineTo(Math.cos(ang2) * p.size * 0.45, Math.sin(ang2) * p.size * 0.45);
          }
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        } else {
          // Szkicowe konfetti z czarną obwódką 1:1 w stylu logo gry
          ctx.fillStyle = p.color;
          ctx.strokeStyle = '#0d0d0d';
          ctx.lineWidth = 1.8;
          ctx.fillRect(-p.size * 0.5, -p.size * 0.35, p.size, p.size * 0.7);
          ctx.strokeRect(-p.size * 0.5, -p.size * 0.35, p.size, p.size * 0.7);
        }
        ctx.restore();
      }
    }

    _pushParticle(opts) {
      if (prefersReduced() || this.particles.length > 220) return;
      this.particles.push({
        x: opts.x,
        y: opts.y,
        vx: opts.vx || 0,
        vy: opts.vy || 0,
        gravity: opts.gravity !== undefined ? opts.gravity : 420,
        drag: opts.drag !== undefined ? opts.drag : 0.985,
        size: opts.size || 8,
        len: opts.len || 10,
        rot: opts.rot || Math.random() * Math.PI * 2,
        vrot: opts.vrot || (Math.random() - 0.5) * 9,
        life: opts.life || 0.85,
        age: 0,
        color: opts.color || '#ffe073',
        shape: opts.shape || 'rect'
      });
      this._ensureLoop();
    }

    magicRing(x, y, color = '#ea80fc', r1 = 150, width = 8, life = 0.55) {
      if (prefersReduced()) return;
      this.rings.push({ x, y, r0: 14, r1, color, width, life, age: 0, alpha: 0.9 });
      this._ensureLoop();
    }

    // Iskry z metalowej rolety przy zamykaniu!
    shutterSparks(rect) {
      if (prefersReduced() || !rect) return;
      const y = rect.bottom - 10;
      const colors = ['#ffe073', '#ff9800', '#ffffff', '#ffeb3b'];
      for (let i = 0; i < 20; i++) {
        const x = rect.left + Math.random() * rect.width;
        const dir = x < rect.left + rect.width * 0.5 ? -1 : 1;
        this._pushParticle({
          x,
          y,
          vx: dir * (70 + Math.random() * 190) + (Math.random() - 0.5) * 80,
          vy: -(60 + Math.random() * 150),
          gravity: 540,
          size: 3,
          len: 9 + Math.random() * 8,
          life: 0.36 + Math.random() * 0.25,
          color: colors[i % colors.length],
          shape: 'spark'
        });
      }
    }

    // Cząsteczki poświaty podczas skanowania Magii
    scannerParticles(rect, isAnomaly = false) {
      if (prefersReduced() || !rect) return;
      const colors = isAnomaly
        ? ['#ea80fc', '#9b4dff', '#ffe073']
        : ['#72ffa5', '#80deea', '#ffffff'];
      for (let step = 0; step < 3; step++) {
        setTimeout(() => {
          const y = rect.top + rect.height * (0.2 + step * 0.28);
          for (let i = 0; i < 9; i++) {
            this._pushParticle({
              x: rect.left + 16 + Math.random() * (rect.width - 32),
              y,
              vx: (Math.random() - 0.5) * 60,
              vy: -(30 + Math.random() * 75),
              gravity: 40,
              size: 5 + Math.random() * 4,
              life: 0.55 + Math.random() * 0.28,
              color: colors[i % colors.length],
              shape: 'star'
            });
          }
        }, step * 190);
      }
    }

    // Efekt wykrycia / złapania fałszywki: rozbryzg bąbelkowej galaretki + pierścień!
    jellyDissolve(rect) {
      if (prefersReduced() || !rect) return;
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.52;
      this.magicRing(cx, cy, '#ea80fc', Math.max(rect.width, 180) * 0.72, 9, 0.52);
      const colors = ['#b545a8', '#ea80fc', '#9b4dff', '#7c4dff', '#ffe073'];
      for (let i = 0; i < 24; i++) {
        const ang = (Math.PI * 2 * i) / 24 + (Math.random() - 0.5) * 0.25;
        const speed = 110 + Math.random() * 210;
        this._pushParticle({
          x: cx + (Math.random() - 0.5) * 30,
          y: cy + (Math.random() - 0.5) * 30,
          vx: Math.cos(ang) * speed,
          vy: Math.sin(ang) * speed - 65,
          gravity: 440,
          size: 7 + Math.random() * 6,
          life: 0.72 + Math.random() * 0.35,
          color: colors[i % colors.length],
          shape: 'blob'
        });
      }
    }

    // Małe iskierki przy puknięciu kucyka lub wyjściu
    sparkleBurst(x, y, isWeird = false, count = 12) {
      if (prefersReduced()) return;
      const colors = isWeird
        ? ['#9b4dff', '#ea80fc', '#ffe073']
        : ['#ffe073', '#ff80ab', '#80d8ff', '#ffffff'];
      for (let i = 0; i < count; i++) {
        const ang = Math.random() * Math.PI * 2;
        const speed = 65 + Math.random() * 145;
        this._pushParticle({
          x,
          y,
          vx: Math.cos(ang) * speed,
          vy: Math.sin(ang) * speed - 40,
          gravity: 220,
          size: 6 + Math.random() * 4,
          life: 0.55 + Math.random() * 0.28,
          color: colors[i % colors.length],
          shape: 'star'
        });
      }
    }

    // Konfetti i fajerwerki przy seriach i zwycięstwach!
    confetti(x = window.innerWidth * 0.5, y = window.innerHeight * 0.35, count = 28) {
      if (prefersReduced()) return;
      const colors = ['#ffe073', '#52c975', '#ea80fc', '#40c4ff', '#ff80ab', '#ffffff'];
      for (let i = 0; i < count; i++) {
        const ang = -Math.PI * 0.5 + (Math.random() - 0.5) * 2.4;
        const speed = 130 + Math.random() * 260;
        this._pushParticle({
          x: x + (Math.random() - 0.5) * 40,
          y: y + (Math.random() - 0.5) * 20,
          vx: Math.cos(ang) * speed,
          vy: Math.sin(ang) * speed - 40,
          gravity: 480,
          drag: 0.98,
          size: 9 + Math.random() * 5,
          life: 1.0 + Math.random() * 0.55,
          color: colors[i % colors.length],
          shape: i % 4 === 0 ? 'star' : 'rect'
        });
      }
    }

    fireworks(bursts = 3) {
      if (prefersReduced()) return;
      const colors = ['#ffe073', '#ea80fc', '#40c4ff', '#52c975', '#ff80ab'];
      for (let b = 0; b < bursts; b++) {
        setTimeout(() => {
          const cx = this.w * (0.22 + Math.random() * 0.56);
          const cy = this.h * (0.18 + Math.random() * 0.32);
          const mainColor = colors[b % colors.length];
          this.magicRing(cx, cy, mainColor, 130, 6, 0.45);
          for (let i = 0; i < 22; i++) {
            const ang = (Math.PI * 2 * i) / 22;
            const spd = 120 + Math.random() * 140;
            this._pushParticle({
              x: cx,
              y: cy,
              vx: Math.cos(ang) * spd,
              vy: Math.sin(ang) * spd,
              gravity: 280,
              drag: 0.96,
              size: 7 + Math.random() * 4,
              life: 0.85 + Math.random() * 0.35,
              color: i % 2 === 0 ? mainColor : '#ffffff',
              shape: 'star'
            });
          }
        }, b * 240);
      }
    }

    // Fala magii i uderzenie podczas walki z Super-Eksperymentem
    bossShockwave(rect, isPlayerShield = false) {
      if (prefersReduced() || !rect) return;
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.5;
      if (isPlayerShield) {
        this.magicRing(cx, cy, '#40c4ff', Math.max(rect.width, 200) * 0.8, 10, 0.42);
        this.magicRing(cx, cy, '#ffe073', Math.max(rect.width, 160) * 0.55, 6, 0.32);
        this.sparkleBurst(cx, cy, false, 14);
      } else {
        this.magicRing(cx, cy, '#ea80fc', Math.max(rect.width, 220) * 0.85, 11, 0.48);
        this.sparkleBurst(cx, cy, true, 12);
      }
    }

    // Web Animations API: potrząsanie elementu (kamera/ekran) — 100% GPU transform!
    shake(el, intensity = 7, duration = 360) {
      if (!el || prefersReduced() || typeof el.animate !== 'function') return;
      el.animate(
        [
          { transform: 'translate3d(0, 0, 0)' },
          { transform: `translate3d(${-intensity}px, ${intensity * 0.4}px, 0) rotate(-0.6deg)` },
          { transform: `translate3d(${intensity}px, ${-intensity * 0.4}px, 0) rotate(0.6deg)` },
          { transform: `translate3d(${-intensity * 0.7}px, ${-intensity * 0.3}px, 0) rotate(-0.3deg)` },
          { transform: `translate3d(${intensity * 0.5}px, ${intensity * 0.3}px, 0)` },
          { transform: 'translate3d(0, 0, 0)' }
        ],
        { duration, easing: 'ease-out' }
      );
    }

    // Web Animations API: podskok / chód kucyka (płynne 60fps!)
    ponyBounce(el, isWeird = false) {
      if (!el || prefersReduced() || typeof el.animate !== 'function') return;
      if (isWeird) {
        el.animate(
          [
            { transform: 'translate3d(0,0,0) scale(1)', filter: 'hue-rotate(0deg)' },
            { transform: 'translate3d(-7px, 2px, 0) scale(1.05, 0.94)', filter: 'hue-rotate(95deg)' },
            { transform: 'translate3d(8px, -6px, 0) scale(0.95, 1.07)', filter: 'hue-rotate(-70deg)' },
            { transform: 'translate3d(-4px, 0, 0) scale(1.02, 0.98)', filter: 'hue-rotate(30deg)' },
            { transform: 'translate3d(0,0,0) scale(1)', filter: 'hue-rotate(0deg)' }
          ],
          { duration: 360, easing: 'cubic-bezier(0.2, 0.9, 0.3, 1)' }
        );
      } else {
        el.animate(
          [
            { transform: 'translate3d(0, 0, 0) scale(1, 1)' },
            { transform: 'translate3d(0, 5px, 0) scale(1.07, 0.92)' },
            { transform: 'translate3d(0, -14px, 0) scale(0.95, 1.06)' },
            { transform: 'translate3d(0, 2px, 0) scale(1.03, 0.97)' },
            { transform: 'translate3d(0, 0, 0) scale(1, 1)' }
          ],
          { duration: 420, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
        );
      }
    }

    // Komiksowe przejście między dniami / falami!
    showDayBanner(title, subtitle) {
      const banner = document.getElementById('day-banner');
      if (!banner) return;
      const tEl = document.getElementById('day-banner-title');
      const sEl = document.getElementById('day-banner-sub');
      if (tEl) tEl.textContent = title;
      if (sEl) sEl.textContent = subtitle;
      banner.classList.remove('hidden');
      if (!prefersReduced() && typeof banner.animate === 'function') {
        banner.animate(
          [
            { opacity: 0, transform: 'translate3d(-40px, 0, 0) scale(0.92) rotate(-2deg)' },
            { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1.02) rotate(-0.6deg)', offset: 0.18 },
            { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1) rotate(-0.4deg)', offset: 0.82 },
            { opacity: 0, transform: 'translate3d(40px, 0, 0) scale(0.95) rotate(1deg)' }
          ],
          { duration: 1350, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
        );
      }
      clearTimeout(this._bannerTimer);
      this._bannerTimer = setTimeout(() => {
        banner.classList.add('hidden');
      }, 1350);
    }

    // Krótki błysk na okienku (np. przy błędzie, złapaniu fałszywki albo ataku bossa)
    flashWindow(color = 'rgba(255, 255, 255, 0.72)') {
      const fl = document.getElementById('window-flash');
      if (!fl || prefersReduced()) return;
      fl.style.background = color;
      fl.classList.remove('hidden');
      if (typeof fl.animate === 'function') {
        const anim = fl.animate([{ opacity: 0.9 }, { opacity: 0 }], { duration: 320, easing: 'ease-out' });
        anim.onfinish = () => fl.classList.add('hidden');
      } else {
        setTimeout(() => fl.classList.add('hidden'), 260);
      }
    }
  }

  window.labFX = new LabFX();
  window.prefersReducedMotion = prefersReduced;
})();
