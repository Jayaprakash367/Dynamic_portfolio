import { useEffect, useRef, useState } from 'react';
import PortfolioDialog from './PortfolioDialog';

interface Bubble {
  id: number;
  x: number;
  y: number;
  value: number;
}
function bubble(id: number): Bubble {
  const chance = Math.random();
  return {
    id,
    x: Math.random() * 83 + 2,
    y: Math.random() * 67 + 12,
    value: chance < 0.12 ? 5 : chance < 0.34 ? 3 : 1,
  };
}

export default function BubblePop({ close }: { close: () => void }) {
  const [round, setRound] = useState(false);
  const [time, setTime] = useState(30);
  const [score, setScore] = useState(0);
  const [bubbles, setBubbles] = useState<Bubble[]>([]);
  const next = useRef(0);
  const combo = useRef({ time: 0, count: 0 });
  useEffect(() => {
    if (!round) return;
    const end = Date.now() + 30000;
    const timer = window.setInterval(() => {
      const remaining = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setTime(remaining);
      if (!remaining) setRound(false);
    }, 150);
    return () => clearInterval(timer);
  }, [round]);
  function start() {
    setScore(0);
    setTime(30);
    combo.current = { time: 0, count: 0 };
    setBubbles(Array.from({ length: 5 }, () => bubble(next.current++)));
    setRound(true);
  }
  function pop(b: Bubble) {
    const now = Date.now();
    const count = now - combo.current.time < 900 ? combo.current.count + 1 : 1;
    combo.current = { time: now, count };
    const replacement = bubble(next.current++);
    setScore((s) => s + b.value * Math.min(3, count));
    setBubbles((old) =>
      old.map((item) => (item.id === b.id ? replacement : item)),
    );
  }
  return (
    <PortfolioDialog label="Bubble Pop" close={close}>
      <div className="dialog-copy game">
        <p className="eyebrow">
          <b />
          Playground
        </p>
        <h2>
          Bubble <em>Pop.</em>
        </h2>
        <p>
          Pop as many bubbles as you can in 30 seconds. A gold star is worth
          three points, a rainbow five. Quick consecutive hits build a combo.
        </p>
        <div className="game-line mono">
          <span>Score {score}</span>
          <span>{time}s</span>
        </div>
        {round ? (
          <div className="arena">
            {bubbles.map((b) => (
              <button
                className={'bubble b' + b.value}
                key={b.id}
                onClick={() => pop(b)}
                style={{ left: b.x + '%', top: b.y + '%' }}
                aria-label={'Pop bubble worth ' + b.value}
              >
                {b.value === 5 ? '✦' : b.value === 3 ? '★' : '·'}
              </button>
            ))}
          </div>
        ) : (
          <>
            <p aria-live="polite">
              {time === 0 ? 'Final score: ' + score : ''}
            </p>
            <button className="primary-button" onClick={start}>
              {time === 0 ? 'Play again' : 'Start game'}
            </button>
          </>
        )}
      </div>
    </PortfolioDialog>
  );
}
