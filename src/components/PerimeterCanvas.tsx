import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '@/lib/hooks';

type Node = { id: string; label: string; x: number; y: number; r: number; core?: boolean };
type Edge = [number, number];

const NODES: Node[] = [
  { id: 'internet', label: 'Интернет', x: 0.08, y: 0.52, r: 5, core: true },
  { id: 'perimeter', label: 'Внешний периметр', x: 0.32, y: 0.28, r: 5.5, core: true },
  { id: 'api', label: 'API', x: 0.56, y: 0.18, r: 4.5 },
  { id: 'app', label: 'Приложения', x: 0.76, y: 0.34, r: 4.5 },
  { id: 'cloud', label: 'Облако', x: 0.54, y: 0.52, r: 4.5 },
  { id: 'ad', label: 'Active Directory', x: 0.34, y: 0.72, r: 4.5 },
  { id: 'db', label: 'Данные', x: 0.74, y: 0.68, r: 5, core: true },
  { id: 'internal', label: 'Внутренняя сеть', x: 0.86, y: 0.52, r: 4.5 },
  { id: 'user', label: 'Сотрудники', x: 0.14, y: 0.78, r: 4 },
];

const EDGES: Edge[] = [
  [0, 1], [1, 2], [2, 3], [1, 4], [4, 3], [0, 5], [5, 4], [4, 6], [3, 7], [7, 6], [5, 8], [8, 6], [1, 5],
];

// A route the signal travels: internet -> perimeter -> api -> app -> internal -> data
const ROUTE = [0, 1, 2, 3, 7, 6];

export function PerimeterCanvas({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const pointer = useRef({ x: 0.5, y: 0.5, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let running = false;
    let t0 = performance.now();
    let progress = 0; // 0..ROUTE.length-1

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, Math.floor(rect.width));
      h = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const pos = (n: Node) => ({ x: n.x * w, y: n.y * h });

    const draw = (time: number) => {
      ctx.clearRect(0, 0, w, h);
      // background grid
      ctx.save();
      ctx.strokeStyle = 'rgba(242,239,232,0.05)';
      ctx.lineWidth = 1;
      const grid = 48;
      for (let x = (w % grid) / 2; x < w; x += grid) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
      }
      for (let y = (h % grid) / 2; y < h; y += grid) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }
      ctx.restore();

      // pointer glow
      if (pointer.current.active) {
        const px = pointer.current.x * w;
        const py = pointer.current.y * h;
        const g = ctx.createRadialGradient(px, py, 0, px, py, 180);
        g.addColorStop(0, 'rgba(255,79,46,0.10)');
        g.addColorStop(1, 'rgba(255,79,46,0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }

      // edges
      for (const [a, b] of EDGES) {
        const pa = pos(NODES[a]);
        const pb = pos(NODES[b]);
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.strokeStyle = 'rgba(242,239,232,0.16)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // active route
      const segCount = ROUTE.length - 1;
      const full = progress;
      for (let i = 0; i < segCount; i++) {
        const a = pos(NODES[ROUTE[i]]);
        const b = pos(NODES[ROUTE[i + 1]]);
        const segProgress = Math.min(1, Math.max(0, full - i));
        if (segProgress <= 0) continue;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(a.x + (b.x - a.x) * segProgress, a.y + (b.y - a.y) * segProgress);
        ctx.strokeStyle = 'rgba(255,79,46,0.75)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      // signal dot
      const segIndex = Math.min(segCount - 1, Math.floor(full));
      const local = Math.min(1, Math.max(0, full - segIndex));
      const sa = pos(NODES[ROUTE[segIndex]]);
      const sb = pos(NODES[ROUTE[Math.min(segCount, segIndex + 1)]]);
      const sx = sa.x + (sb.x - sa.x) * local;
      const sy = sa.y + (sb.y - sa.y) * local;
      const glow = ctx.createRadialGradient(sx, sy, 0, sx, sy, 26);
      glow.addColorStop(0, 'rgba(255,79,46,0.55)');
      glow.addColorStop(1, 'rgba(255,79,46,0)');
      ctx.fillStyle = glow;
      ctx.fillRect(sx - 30, sy - 30, 60, 60);
      ctx.beginPath();
      ctx.arc(sx, sy, 3.5, 0, Math.PI * 2);
      ctx.fillStyle = '#FF4F2E';
      ctx.fill();

      // nodes
      for (let i = 0; i < NODES.length; i++) {
        const n = NODES[i];
        const p = pos(n);
        // proximity highlight
        const dx = (pointer.current.x * w - p.x);
        const dy = (pointer.current.y * h - p.y);
        const dist = Math.sqrt(dx * dx + dy * dy);
        const near = pointer.current.active && dist < 120;

        // outer ring
        ctx.beginPath();
        ctx.arc(p.x, p.y, n.r + (near ? 5 : 3), 0, Math.PI * 2);
        ctx.strokeStyle = near ? 'rgba(255,79,46,0.7)' : 'rgba(242,239,232,0.18)';
        ctx.lineWidth = 1;
        ctx.stroke();

        // dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, n.r * (n.core ? 1 : 0.85), 0, Math.PI * 2);
        ctx.fillStyle = near || ROUTE.includes(i) ? '#FF4F2E' : '#D7D2C8';
        ctx.fill();

        // label
        ctx.font = '11px "JetBrains Mono", ui-monospace, monospace';
        ctx.fillStyle = near ? '#F2EFE8' : 'rgba(242,239,232,0.72)';
        ctx.textBaseline = 'top';
        const labelY = p.y + n.r + 10;
        ctx.fillText(n.label.toUpperCase(), p.x + 10, labelY);
        // label leader
        ctx.beginPath();
        ctx.moveTo(p.x + 2, p.y + n.r + 6);
        ctx.lineTo(p.x + 8, p.y + n.r + 10);
        ctx.strokeStyle = 'rgba(242,239,232,0.25)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // legend / frame
      ctx.save();
      ctx.strokeStyle = 'rgba(242,239,232,0.14)';
      ctx.strokeRect(12, 12, w - 24, h - 24);
      // corner ticks
      const corners = [[12, 12, 1, 1], [w - 12, 12, -1, 1], [12, h - 12, 1, -1], [w - 12, h - 12, -1, -1]];
      for (const [cx, cy, sxm, sym] of corners) {
        ctx.beginPath();
        ctx.moveTo(cx, cy + sym * 14);
        ctx.lineTo(cx, cy);
        ctx.lineTo(cx + sxm * 14, cy);
        ctx.strokeStyle = 'rgba(255,79,46,0.7)';
        ctx.stroke();
      }
      ctx.restore();

      // status label
      ctx.font = '11px "JetBrains Mono", ui-monospace, monospace';
      ctx.fillStyle = 'rgba(242,239,232,0.55)';
      ctx.fillText('КАРТА ПЕРИМЕТРА / LIVE TRACE', 24, h - 28);
      ctx.fillStyle = '#FF4F2E';
      ctx.fillRect(24, h - 40, 18, 2);

      // animate
      if (!reduced && running) {
        const dt = Math.min(48, time - t0);
        t0 = time;
        progress += dt * 0.00055;
        const total = ROUTE.length - 1 + 0.8;
        if (progress > total) progress = -0.4;
      }
    };

    const frame = (time: number) => {
      draw(time);
      if (running) raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (running) return;
      running = true;
      t0 = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const onVisibility = () => {
      if (document.hidden) stop();
      else { draw(performance.now()); if (!reduced) start(); }
    };

    resize();
    draw(performance.now());
    if (!reduced) start();

    const ro = new ResizeObserver(() => { resize(); draw(performance.now()); });
    ro.observe(wrap);
    document.addEventListener('visibilitychange', onVisibility);

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.current = { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height, active: true };
      if (reduced) draw(performance.now());
    };
    const onLeave = () => { pointer.current.active = false; if (reduced) draw(performance.now()); };
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerleave', onLeave);

    return () => {
      stop();
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
    };
  }, [reduced]);

  return (
    <div ref={wrapRef} className={className} style={{ width: '100%', height: '100%', minHeight: 360, position: 'relative' }}>
      <canvas ref={canvasRef} style={{ display: 'block', width: '100%', height: '100%' }} aria-hidden="true" />
      <span className="sr-only">Схема периметра: интернет, внешний периметр, API, приложения, облако, Active Directory, внутренняя сеть и данные. Сигнал показывает путь проверки.</span>
    </div>
  );
}
