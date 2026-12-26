import { useEffect, useRef } from 'react';

// Original perspective-projected particle sculpture; no WebGL or external assets required.
export default function CinematicVisual({ enabled, children }) {
  const stage = useRef(null);
  const canvas = useRef(null);

  useEffect(() => {
    const frame = stage.current;
    const surface = canvas.current;
    const ctx = surface.getContext('2d');
    if (!ctx) return;
    let width = 1, height = 1, dpr = 1, raf = 0, visible = true;
    let px = 0, py = 0, targetX = 0, targetY = 0;
    let start = performance.now();
    const points = Array.from({ length: 1152 }, (_, i) => {
      const u = (i % 96) / 96 * Math.PI * 2;
      const v = Math.floor(i / 96) / 11 * 2 - 1;
      const r = 0.82 + 0.23 * Math.cos(3 * u) + 0.11 * v;
      return { u, v, r };
    });
    const draw = (now) => {
      const t = enabled ? (now - start) / 1000 : 0;
      px += (targetX - px) * 0.07;
      py += (targetY - py) * 0.07;
      const scroll = enabled ? Math.max(-1, Math.min(1, frame.getBoundingClientRect().top / window.innerHeight)) : 0;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      const angle = t * 0.24 + px * 0.5;
      const pitch = -0.22 + py * 0.35 + scroll * 0.18;
      const scale = Math.min(width * 0.34, height * 0.76);
      for (const { u, v, r } of points) {
        const a = u + angle;
        const x = Math.cos(a) * r;
        const z = Math.sin(a) * r;
        const y = Math.sin(u * 3 + t * 0.38) * 0.24 + v * 0.34;
        const ry = y * Math.cos(pitch) - z * Math.sin(pitch);
        const rz = y * Math.sin(pitch) + z * Math.cos(pitch);
        const perspective = 3.8 / (3.8 - rz);
        const light = Math.max(0, Math.min(1, (rz + 1.2) / 2.4));
        const size = (0.6 + light * 0.85) * perspective;
        ctx.fillStyle = 'rgba(233,165,108,' + (0.18 + light * 0.72) + ')';
        ctx.beginPath();
        ctx.arc(width / 2 + x * scale * perspective, height / 2 + ry * scale * perspective, size, 0, Math.PI * 2);
        ctx.fill();
      }
      if (enabled && visible) raf = requestAnimationFrame(draw);
    };
    const restart = () => {
      cancelAnimationFrame(raf);
      draw(performance.now());
    };
    const resize = () => {
      const bounds = surface.getBoundingClientRect();
      width = Math.max(1, bounds.width);
      height = Math.max(1, bounds.height);
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      surface.width = Math.round(width * dpr);
      surface.height = Math.round(height * dpr);
      restart();
    };
    const move = (event) => {
      if (!enabled || event.pointerType === 'touch') return;
      const box = frame.getBoundingClientRect();
      targetX = (event.clientX - box.left) / box.width * 2 - 1;
      targetY = (event.clientY - box.top) / box.height * 2 - 1;
      frame.style.setProperty('--tilt-x', (targetY * -5) + 'deg');
      frame.style.setProperty('--tilt-y', (targetX * 6) + 'deg');
      frame.style.setProperty('--light-x', ((targetX + 1) * 50) + '%');
      frame.style.setProperty('--light-y', ((targetY + 1) * 50) + '%');
    };
    const reset = () => {
      targetX = targetY = 0;
      frame.style.setProperty('--tilt-x', '0deg');
      frame.style.setProperty('--tilt-y', '0deg');
      frame.style.setProperty('--light-x', '50%');
      frame.style.setProperty('--light-y', '10%');
    };
    const observer = new ResizeObserver(resize);
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) restart();
      else cancelAnimationFrame(raf);
    });
    observer.observe(surface);
    visibility.observe(frame);
    frame.addEventListener('pointermove', move);
    frame.addEventListener('pointerleave', reset);
    reset();
    resize();
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      visibility.disconnect();
      frame.removeEventListener('pointermove', move);
      frame.removeEventListener('pointerleave', reset);
      reset();
    };
  }, [enabled]);

  return (
    <div className="cinematic-stage" ref={stage}>
      <div className="cinematic-sculpture" aria-hidden="true">
        <canvas ref={canvas} />
      </div>
      <div className="cinematic-panel">{children}</div>
    </div>
  );
}
