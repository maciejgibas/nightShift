(() => {
  if (typeof window === 'undefined') return;

  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;

  const context = canvas.getContext('2d');
  const prefersReducedMotion =
    typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-motion: reduce)')
      : null;
  const particles = [];
  let animationFrameId;
  let width = window.innerWidth;
  let height = window.innerHeight;
  const maxParticles = 90;

  const theme = {
    backgroundFade: 'rgba(5, 8, 20, 0.14)',
    glowPrimary: 'rgba(154, 77, 255, 0.7)',
    glowSecondary: 'rgba(77, 213, 255, 0.55)',
  };

  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.3;
      this.vy = (Math.random() - 0.5) * 0.3;
      this.radius = Math.random() * 1.8 + 0.6;
      this.alpha = Math.random() * 0.6 + 0.2;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < -50 || this.x > width + 50 || this.y < -50 || this.y > height + 50) {
        this.reset();
        if (Math.random() > 0.5) {
          this.x = Math.random() > 0.5 ? -10 : width + 10;
          this.y = Math.random() * height;
        } else {
          this.y = Math.random() > 0.5 ? -10 : height + 10;
          this.x = Math.random() * width;
        }
      }
    }

    render(ctx) {
      ctx.beginPath();
      const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.radius * 8);
      gradient.addColorStop(0, `rgba(154, 77, 255, ${this.alpha})`);
      gradient.addColorStop(0.6, `rgba(77, 213, 255, ${this.alpha * 0.25})`);
      gradient.addColorStop(1, 'transparent');
      ctx.fillStyle = gradient;
      ctx.fillRect(this.x - this.radius * 8, this.y - this.radius * 8, this.radius * 16, this.radius * 16);
    }
  }

  const initParticles = () => {
    particles.length = 0;
    for (let i = 0; i < maxParticles; i += 1) {
      particles.push(new Particle());
    }
  };

  const resizeCanvas = () => {
    width = window.innerWidth;
    height = window.innerHeight;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    context.setTransform(1, 0, 0, 1, 0, 0);
    context.scale(dpr, dpr);
  };

  const drawConnections = () => {
    for (let i = 0; i < particles.length; i += 1) {
      for (let j = i + 1; j < particles.length; j += 1) {
        const a = particles[i];
        const b = particles[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 140) {
          const opacity = 1 - dist / 160;
          context.strokeStyle = `rgba(154, 77, 255, ${opacity * 0.12})`;
          context.lineWidth = 1;
          context.beginPath();
          context.moveTo(a.x, a.y);
          context.lineTo(b.x, b.y);
          context.stroke();
        }
      }
    }
  };

  const render = () => {
    context.fillStyle = theme.backgroundFade;
    context.fillRect(0, 0, width, height);

    particles.forEach((particle) => {
      particle.update();
      particle.render(context);
    });

    drawConnections();

    animationFrameId = window.requestAnimationFrame(render);
  };

  const start = () => {
    if (prefersReducedMotion && prefersReducedMotion.matches) {
      context.clearRect(0, 0, width, height);
      return;
    }
    window.cancelAnimationFrame(animationFrameId);
    render();
  };

  const stop = () => {
    window.cancelAnimationFrame(animationFrameId);
    context.clearRect(0, 0, width, height);
  };

  const handleMotionPreference = () => {
    if (prefersReducedMotion && prefersReducedMotion.matches) {
      stop();
    } else {
      start();
    }
  };

  resizeCanvas();
  initParticles();
  start();

  window.addEventListener('resize', () => {
    resizeCanvas();
    initParticles();
  });

  if (prefersReducedMotion) {
    if (typeof prefersReducedMotion.addEventListener === 'function') {
      prefersReducedMotion.addEventListener('change', handleMotionPreference);
    } else if (typeof prefersReducedMotion.addListener === 'function') {
      prefersReducedMotion.addListener(handleMotionPreference);
    }
  }
})();
