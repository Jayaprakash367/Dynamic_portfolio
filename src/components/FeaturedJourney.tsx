import { useRef, useState, type CSSProperties } from 'react';
import { ArrowUpRight, ArrowLeft, ArrowRight, ArrowDown } from 'lucide-react';
import { works, openStudy, featureImage } from '../data/collection';
import './journey.css';

const featured = works.slice(0, 3);
const accents = ['#81d9fe', '#77e4d7', '#ffb594'];

export default function FeaturedJourney() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const work = featured[index];
  const swipe = useRef({ x: 0, y: 0 });

  function select(target: number) {
    if (target === index) return;
    setDirection(Math.sign(target - index));
    setIndex((target + featured.length) % featured.length);
  }

  return (
    <section className="journey page-section wrap" id="journey" aria-label="Featured projects">
      <div className="section-lead">
        <div>
          <p className="eyebrow"><b /> A selection of work / 2024—2026</p>
          <h2>Ideas made <em>real.</em></h2>
        </div>
        <div>
          <p className="section-intro">From a question to something you can use. Explore a few projects close to my heart.</p>
          <a className="text-link" href="#works">All nine projects <ArrowDown size={16} /></a>
        </div>
      </div>
      <div className="screening" role="group" aria-roledescription="carousel" aria-label="Project showcase"
        style={{ '--tint': accents[index], '--dir': direction } as CSSProperties}
        onKeyDown={e => {
          if (e.key === 'ArrowRight') select(index + 1);
          if (e.key === 'ArrowLeft') select(index - 1);
        }}>
        <div className="showcase">
          <button className="showcase-art"
            aria-label={'Explore ' + work.name}
            onTouchStart={e => {
              const { clientX: x, clientY: y } = e.touches[0];
              swipe.current = { x, y };
            }}
            onTouchEnd={e => {
              const dx = swipe.current.x - e.changedTouches[0].clientX;
              const dy = swipe.current.y - e.changedTouches[0].clientY;
              if (Math.abs(dx) > Math.max(Math.abs(dy), 54)) select(index + Math.sign(dx));
            }}
            onPointerMove={e => {
              if (e.pointerType !== 'mouse') return;
              const el = e.currentTarget;
              const rect = el.getBoundingClientRect();
              el.style.setProperty('--rx', (0.5 - (e.clientY - rect.top) / rect.height) * 12 + 'deg');
              el.style.setProperty('--ry', ((e.clientX - rect.left) / rect.width - 0.5) * 16 + 'deg');
            }}
            onPointerLeave={e => {
              e.currentTarget.style.removeProperty('--rx');
              e.currentTarget.style.removeProperty('--ry');
            }}
            onClick={() => openStudy(work)}>
            {featured.map((item, i) => (
              <span className="screen-layer" key={item.cover} data-visible={i === index}>
                <img src={featureImage(item)} alt="" loading="lazy" draggable={false} />
              </span>
            ))}
          </button>
          <div className="showcase-info">
            <div aria-live="polite" aria-atomic="true">
              <div key={work.cover} className="showcase-description">
                <span className="mono">0{index + 1} / {work.discipline}</span>
                <h3>{work.name}</h3>
                <p>{work.summary}</p>
                <ul className="tags">{work.tools.slice(0, 3).map(tool => <li key={tool}>{tool}</li>)}</ul>
              </div>
            </div>
            <button className="primary-button" onClick={() => openStudy(work)}>
              View case study <ArrowUpRight size={18} />
            </button>
          </div>
        </div>
        <div className="filmstrip">
          <div className="showcase-chapters">
            {featured.map((item, i) => (
              <button key={item.cover} aria-pressed={i === index} onClick={() => select(i)} aria-label={'Show ' + item.name}>
                <img src={featureImage(item)} loading="lazy" alt="" />
                <span>{item.name}</span>
              </button>
            ))}
          </div>
          <div className="showcase-nav">
            <button onClick={() => select(index - 1)} aria-label="Previous featured project"><ArrowLeft size={19} /></button>
            <span className="mono">0{index + 1} <span>/ 0{featured.length}</span></span>
            <button onClick={() => select(index + 1)} aria-label="Next featured project"><ArrowRight size={19} /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
