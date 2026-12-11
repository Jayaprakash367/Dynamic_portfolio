import { useEffect, useRef } from 'react';
import { Box, Move, RotateCcw } from 'lucide-react';
import { createKnotRenderer } from '../lib/trefoil';

export default function FormStudy() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const rotation = useRef({ yaw: 0.24, pitch: -0.31 });
  const drag = useRef<{ x: number; y: number; id: number } | null>(null);
  const renderer = useRef<ReturnType<typeof createKnotRenderer>>();
  const frame = useRef(0);
  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function draw() {
    if (frame.current) return;
    frame.current = requestAnimationFrame(() => {
      frame.current = 0;
      const el = canvas.current;
      const ctx = el?.getContext('2d');
      if (!el || !ctx) return;
      renderer.current ??= createKnotRenderer(el.width, el.height);
      const rgba = renderer.current(
        rotation.current.yaw,
        rotation.current.pitch,
      );
      ctx.putImageData(new ImageData(rgba, el.width, el.height), 0, 0);
      el.style.opacity = '1';
      el.parentElement?.classList.add('rotated');
    });
  }

  function rotate(dx: number, dy: number) {
    rotation.current.yaw += dx;
    rotation.current.pitch = Math.max(
      -1.4,
      Math.min(1.4, rotation.current.pitch + dy),
    );
    draw();
  }

  return (
    <figure className="study">
      <div className="study-heading mono">
        <span>
          <i /> Interactive object
        </span>
        <span>Fig. 01</span>
      </div>
      <div
        className="study-stage"
        role="group"
        aria-label="Trefoil sculpture. Drag to rotate or use the arrow keys."
        tabIndex={0}
        onPointerDown={(e) => {
          if (!e.isPrimary || e.button !== 0) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          drag.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
        }}
        onPointerMove={(e) => {
          const start = drag.current;
          if (!start || start.id !== e.pointerId) return;
          rotate((e.clientX - start.x) * 0.012, (e.clientY - start.y) * 0.009);
          start.x = e.clientX;
          start.y = e.clientY;
        }}
        onLostPointerCapture={() => {
          drag.current = null;
        }}
        onKeyDown={(e) => {
          const offsets: Record<string, [number, number]> = {
            ArrowRight: [0.15, 0],
            ArrowLeft: [-0.15, 0],
            ArrowUp: [0, -0.15],
            ArrowDown: [0, 0.15],
          };
          if (offsets[e.key]) {
            e.preventDefault();
            rotate(...offsets[e.key]);
          }
        }}
      >
        <img
          src="/trefoil.png"
          alt="A copper-orange ribbed trefoil knot"
          width="840"
          height="720"
          draggable="false"
          fetchPriority="high"
        />
        <canvas ref={canvas} width="700" height="600" aria-hidden="true" />
      </div>
      <figcaption>
        <div>
          <Box size={16} />
          <span>Trefoil study</span>
        </div>
        <div className="study-controls">
          <span>
            <Move size={13} /> Drag to rotate
          </span>
          <button
            aria-label="Reset sculpture orientation"
            onClick={() => {
              rotation.current = { yaw: 0.24, pitch: -0.31 };
              draw();
            }}
          >
            <RotateCcw size={14} />
          </button>
        </div>
      </figcaption>
    </figure>
  );
}
