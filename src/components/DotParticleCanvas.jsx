import { useEffect, useRef, useCallback } from 'react';

// Theme gradient stops: linear-gradient(135deg, #FBBF24 0%, #F59E0B 48%, #D97706 100%)
const GRADIENT_STOPS = [
  { pos: 0, rgb: [251, 191, 36] },   // #FBBF24
  { pos: 0.48, rgb: [245, 158, 11] }, // #F59E0B
  { pos: 1, rgb: [217, 119, 6] },    // #D97706
];

function sampleThemeGradient(t) {
  const clamped = Math.max(0, Math.min(1, t));
  if (clamped <= GRADIENT_STOPS[1].pos) {
    const localT = clamped / GRADIENT_STOPS[1].pos;
    const [r1, g1, b1] = GRADIENT_STOPS[0].rgb;
    const [r2, g2, b2] = GRADIENT_STOPS[1].rgb;
    return [
      Math.round(r1 + (r2 - r1) * localT),
      Math.round(g1 + (g2 - g1) * localT),
      Math.round(b1 + (b2 - b1) * localT),
    ];
  }
  const localT = (clamped - GRADIENT_STOPS[1].pos) / (1 - GRADIENT_STOPS[1].pos);
  const [r1, g1, b1] = GRADIENT_STOPS[1].rgb;
  const [r2, g2, b2] = GRADIENT_STOPS[2].rgb;
  return [
    Math.round(r1 + (r2 - r1) * localT),
    Math.round(g1 + (g2 - g1) * localT),
    Math.round(b1 + (b2 - b1) * localT),
  ];
}

const DotParticleCanvas = ({ animationSpeed = 0.006 }) => {
  const canvasRef = useRef(null);
  const requestIdRef = useRef(null);
  const timeRef = useRef(0);
  const lastFrameRef = useRef(0);
  const dprRef = useRef(1);
  const particles = useRef([]);

  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    dprRef.current = dpr;
    const displayWidth = window.innerWidth;
    const displayHeight = window.innerHeight;
    canvas.width = displayWidth * dpr;
    canvas.height = displayHeight * dpr;
    canvas.style.width = `${displayWidth}px`;
    canvas.style.height = `${displayHeight}px`;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }, []);

  const stepAnimation = useCallback(
    (now) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const dt = lastFrameRef.current ? Math.min(now - lastFrameRef.current, 32) : 16.67;
      lastFrameRef.current = now;
      const scale = dt / 16.67;

      timeRef.current += animationSpeed * scale;
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;

      ctx.clearRect(0, 0, width, height);

      particles.current = particles.current.filter((particle) => {
        particle.life += dt;
        particle.x += particle.vx * scale;
        particle.y += particle.vy * scale;
        particle.vy += 0.02 * scale;

        const damping = Math.pow(0.995, scale);
        particle.vx *= damping;
        particle.vy *= damping;

        const organicX = Math.sin(timeRef.current + particle.angle) * 0.3 * scale;
        const organicY = Math.cos(timeRef.current + particle.angle * 0.7) * 0.2 * scale;
        particle.x += organicX;
        particle.y += organicY;

        const lifeProgress = particle.life / particle.maxLife;
        const alpha = Math.max(0, (1 - lifeProgress) * 0.88);
        const currentSize = particle.size * (1 - lifeProgress * 0.3);

        if (alpha > 0) {
          const [r, g, b] = particle.rgb;
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
          ctx.beginPath();
          ctx.arc(particle.x, particle.y, currentSize, 0, 2 * Math.PI);
          ctx.fill();
        }

        return (
          particle.life < particle.maxLife &&
          particle.x > -50 &&
          particle.x < width + 50 &&
          particle.y > -50 &&
          particle.y < height + 50
        );
      });

      if (particles.current.length > 0) {
        requestIdRef.current = requestAnimationFrame(stepAnimation);
      } else {
        ctx.clearRect(0, 0, width, height);
        requestIdRef.current = null;
        lastFrameRef.current = 0;
      }
    },
    [animationSpeed]
  );

  const handleMouseDown = useCallback(
    (e) => {
      // Only trigger on primary/standard mouse click (avoid right-click context menu clutter)
      if (e.button !== 0) return;

      const x = e.clientX;
      const y = e.clientY;

      const numParticles = 25 + Math.random() * 15;
      for (let i = 0; i < numParticles; i++) {
        const angle =
          (Math.PI * 2 * i) / numParticles + (Math.random() - 0.5) * 0.5;
        const speed = 2 + Math.random() * 4;
        const size = 1 + Math.random() * 3;
        // Project angle along 135deg gradient axis for rich #FBBF24 -> #F59E0B -> #D97706 burst
        const gradientPos = 0.5 + 0.5 * Math.cos(angle - Math.PI / 4);

        particles.current.push({
          x: x + (Math.random() - 0.5) * 10,
          y: y + (Math.random() - 0.5) * 10,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 2000 + Math.random() * 3000,
          size,
          angle,
          speed,
          rgb: sampleThemeGradient(gradientPos),
        });
      }

      for (let i = 0; i < 8; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.5 + Math.random() * 1.5;
        const gradientPos = Math.random();

        particles.current.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 4000 + Math.random() * 2000,
          size: 2 + Math.random() * 2,
          angle,
          speed,
          rgb: sampleThemeGradient(gradientPos),
        });
      }

      if (!requestIdRef.current) {
        lastFrameRef.current = 0;
        requestIdRef.current = requestAnimationFrame(stepAnimation);
      }
    },
    [stepAnimation]
  );

  useEffect(() => {
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('mousedown', handleMouseDown);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousedown', handleMouseDown);
      if (requestIdRef.current) {
        cancelAnimationFrame(requestIdRef.current);
        requestIdRef.current = null;
      }
      timeRef.current = 0;
      lastFrameRef.current = 0;
      particles.current = [];
    };
  }, [resizeCanvas, handleMouseDown]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 w-full h-full overflow-hidden"
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
};

export default DotParticleCanvas;
