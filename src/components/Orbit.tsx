import { useEffect, useRef, useState } from 'react';
import { MoveHorizontal, Pause, Play } from 'lucide-react';
import type { createOrbit } from '../lib/orbit';

const startAngle = 24;
const clampAngle = (a: number) => Math.min(70, Math.max(-45, a));

export default function Orbit() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const [angle, setAngle] = useState(startAngle);
  const drag = useRef<{ x: number; angle: number }>();
  const view = useRef({ angle, paused, pitch: 0, rotate: 0, refresh: () => {} });

  useEffect(() => {
    Object.assign(view.current, { angle, paused });
    view.current.refresh();
  }, [angle, paused]);

  useEffect(() => {
    const element = canvas.current!;
    const target = view.current;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let scene: ReturnType<typeof createOrbit> | undefined;
    let visible = false;
    let disposed = false;
    let loading = false;
    let frame = 0;
    let last = 0;
    let seconds = 0;
    let pitch = 0;
    let turn = 0;
    let roll = startAngle;
    let maxWidth = 1600;
    let slowFrames = 0;
    let covered = false;
    let travel = 0;

    function resize() {
      if (!scene) return;
      const width = Math.round(element.clientWidth * Math.min(1.65, devicePixelRatio));
      scene.resize(Math.min(width, maxWidth));
      wake();
    }

    function tick(now: number) {
      frame = 0;
      if (!scene || !visible || covered || document.hidden || reduce.matches) return;
      const elapsed = now - last;
      const still = target.paused;
      if (elapsed < 15 && !still) return wake();
      // Lower fill rate on slower graphics hardware. The poster covers startup.
      slowFrames = elapsed > 70 && elapsed < 500 ? slowFrames + 1 : 0;
      if (slowFrames >= 6 && maxWidth > 800) {
        maxWidth = Math.max(800, Math.round(maxWidth * .78));
        slowFrames = 0;
        resize();
      }
      last = now;
      if (!still) seconds += Math.min(80, elapsed) / 1000;
      const ease = still ? 1 : 1 - Math.exp(-elapsed / 110);
      if (!still) travel += (Math.min(1, Math.max(0, window.scrollY / innerHeight)) - travel) * ease;
      roll += (target.angle - roll) * ease;
      pitch += (target.pitch - pitch) * ease;
      turn += (target.rotate - turn) * ease;
      scene.draw(seconds, roll * Math.PI / 180 - travel * .22,
        .165 + pitch + Math.sin(seconds * .35) * .014 + travel * .08, turn);
      if (!still) wake();
    }

    function wake() {
      if (!frame && visible && !covered && !document.hidden && !reduce.matches && scene) {
        frame = requestAnimationFrame(tick);
      }
    }

    async function update() {
      if (!visible || covered || document.hidden || reduce.matches) return;
      if (!scene && !loading) {
        loading = true;
        try {
          const options = { depth: false, antialias: false };
          if (!element.getContext('webgl2', options) && !element.getContext('webgl', options)) return;
          const { createOrbit } = await import('../lib/orbit');
          if (disposed) return;
          scene = createOrbit(element);
          resize();
          setReady(true);
        } catch {
          // Browsers without WebGL retain the same composition as a still.
          setReady(false);
        }
      }
      wake();
    }

    // Pause the shader while a case study, game or terminal covers it.
    const overlay = new MutationObserver(() => {
      covered = !!document.querySelector('dialog[open]');
      if (!covered) update();
    });
    overlay.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['open'] });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(element);
    const sizing = new ResizeObserver(resize);
    sizing.observe(element);
    const lost = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      setReady(false);
      scene = undefined;
    };
    target.refresh = wake;
    element.addEventListener('webglcontextlost', lost);
    reduce.addEventListener('change', update);
    document.addEventListener('visibilitychange', update);
    return () => {
      disposed = true;
      overlay.disconnect();
      observer.disconnect();
      sizing.disconnect();
      cancelAnimationFrame(frame);
      element.removeEventListener('webglcontextlost', lost);
      reduce.removeEventListener('change', update);
      document.removeEventListener('visibilitychange', update);
      scene?.destroy();
    };
  }, []);

  return (
    <div className={'orbit' + (ready ? ' orbit-ready' : '')}>
      <div className="orbit-art">
        <canvas ref={canvas} aria-hidden="true" />
      </div>
      {ready && (
        <div className="orbit-controls">
          <div className="orbit-target"
            role="slider" tabIndex={0} aria-label="Rotate black hole"
            aria-valuemin={-45} aria-valuemax={70} aria-valuenow={angle}
            aria-valuetext={angle + ' degrees'}
            onKeyDown={(event) => {
              const values: Record<string, number> = {
                ArrowRight: angle + 4, ArrowUp: angle + 4, ArrowLeft: angle - 4,
                ArrowDown: angle - 4, Home: -45, End: 70, '0': startAngle,
              };
              if (event.key in values) {
                event.preventDefault();
                setAngle(clampAngle(values[event.key]));
              }
            }}
            onPointerDown={(event) => {
              event.currentTarget.setPointerCapture(event.pointerId);
              drag.current = { x: event.clientX, angle };
            }}
            onLostPointerCapture={() => { drag.current = undefined; }}
            onDoubleClick={() => setAngle(startAngle)}
            onPointerMove={(event) => {
              const rect = event.currentTarget.getBoundingClientRect();
              if (drag.current) {
                const dx = (event.clientX - drag.current.x) / rect.width;
                setAngle(clampAngle(Math.round(drag.current.angle + dx * 125)));
              }
              if (!paused) {
                const x = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
                const y = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
                view.current.pitch = (y - .5) * .09;
                view.current.rotate = (x - .5) * .105;
              }
            }}
            onPointerLeave={() => {
              view.current.pitch = view.current.rotate = 0;
            }}
          />
          <div className="orbit-caption mono">
            <MoveHorizontal size={17} /> Drag to rotate
            <span className="orbit-scale" aria-hidden="true">
              <i style={{ left: (angle + 45) / 115 * 100 + '%' }} />
            </span>
            <span className="orbit-angle" aria-hidden="true">{angle}°</span>
            <button onClick={() => setPaused(!paused)} aria-label={paused ? 'Play orbit animation' : 'Pause orbit animation'}>
              {paused ? <Play size={12} /> : <Pause size={12} />}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
