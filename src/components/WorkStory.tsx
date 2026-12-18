import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown, Maximize2, X } from 'lucide-react';
import { artwork, works, type Work } from '../data/collection';
import { studies } from '../data/studies';
import ProjectPreview from './ProjectPreview';
import './story.css';

const chapters = ['Overview', 'Preview', 'Build', 'Outcome'];
const number = (n: number) => String(n).padStart(2, '0');

function Gallery({ work }: { work: Work }) {
  const [current, setCurrent] = useState(0);
  const lightbox = useRef<HTMLDialogElement>(null);
  const images = (studies[work.cover].screens ?? []).map(([file, caption]) => ({
    src: '/studies/' + file, caption,
  }));
  if (work.cover !== 'safenet') images.push({ src: artwork(work), caption: work.name + ' · Original portfolio artwork' });
  const image = images[current];
  const change = (by: number) => setCurrent((current + by + images.length) % images.length);
  const controls = images.length > 1 && (
    <div className="shot-controls">
      <button onClick={() => change(-1)} aria-label="Previous image"><ArrowLeft size={17} /></button>
      <span className="mono">{number(current + 1)} / {number(images.length)}</span>
      <button onClick={() => change(1)} aria-label="Next image"><ArrowRight size={17} /></button>
    </div>
  );
  return (
    <figure className="reader-gallery">
      <button className="shot" aria-label="Enlarge project image" onClick={() => lightbox.current?.showModal()}>
        <img key={image.src} src={image.src} alt={image.caption} />
        <Maximize2 size={19} />
      </button>
      <figcaption>
        <span aria-live="polite">{image.caption}</span>
        {controls}
      </figcaption>
      <dialog className="lightbox" ref={lightbox} aria-label={work.name + ' image viewer'} data-lenis-prevent
        onClick={e => { if (e.target === e.currentTarget) lightbox.current?.close(); }}>
        <button className="round-close" onClick={() => lightbox.current?.close()} aria-label="Close image"><X size={18} /></button>
        <div className="lightbox-picture" style={{ backgroundImage: 'url("' + image.src + '")' }} role="img" aria-label={image.caption} />
        {controls}
      </dialog>
    </figure>
  );
}

interface Props {
  active: Work;
  close: () => void;
  navigate: (work: Work) => void;
}

export default function WorkStory({ active, close, navigate }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [chapter, setChapter] = useState(0);
  const index = works.indexOf(active);
  const next = works[(index + 1) % works.length];
  const previous = works[(index + works.length - 1) % works.length];
  const study = studies[active.cover];

  useLayoutEffect(() => {
    const reader = dialog.current!;
    const trigger = document.activeElement as HTMLElement | null;
    reader.showModal();
    return () => {
      reader.close();
      trigger?.focus({ preventScroll: true });
    };
  }, []);

  useLayoutEffect(() => {
    const reader = dialog.current!;
    reader.scrollTop = 0;
    reader.style.setProperty('--read', '0%');
    reader.querySelector<HTMLElement>('h2')?.focus({ preventScroll: true });
    setChapter(0);
    const title = document.title;
    document.title = active.name + ' — Case study · Jayaprakash K';
    return () => { document.title = title; };
  }, [active]);

  useEffect(() => {
    const reader = dialog.current!;
    function update() {
      const bottom = reader.scrollHeight - reader.clientHeight;
      const progress = reader.scrollTop / Math.max(bottom, 1);
      reader.style.setProperty('--read', Math.min(100, progress * 100) + '%');
      const sections = reader.querySelectorAll<HTMLElement>('[data-chapter]');
      let current = 0;
      sections.forEach((section, i) => {
        if (section.getBoundingClientRect().top < reader.clientHeight * .36) current = i;
      });
      setChapter(progress > .99 ? chapters.length - 1 : current);
    }
    reader.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      reader.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  function jump(name: string) {
    const section = dialog.current?.querySelector<HTMLElement>('[data-chapter="' + name + '"]');
    section?.focus({ preventScroll: true });
    section?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }

  return (
    <dialog ref={dialog} aria-labelledby="study-title" className="reader" data-lenis-prevent
      style={{ '--tone': study.accent } as CSSProperties}
      onCancel={e => {
        if (e.target !== e.currentTarget) return;
        e.preventDefault();
        close();
      }}>
      <header className="reader-bar">
        <button className="reader-close" onClick={close} aria-label="Close case study"><X size={18} /> <span>Close</span></button>
        <nav aria-label="Case study chapters">
          {chapters.map((label, i) => (
            <button key={label} aria-current={chapter === i ? 'location' : undefined}
              onClick={() => jump(label)}>{label}</button>
          ))}
        </nav>
        <div className="reader-switch">
          <button onClick={() => navigate(previous)} aria-label={'Previous project, ' + previous.name}><ArrowLeft size={17} /></button>
          <label className="mono">
            {number(index + 1)} / {number(works.length)} <ChevronDown size={14} />
            <select aria-label="Jump to project" value={index} onChange={(e) => navigate(works[Number(e.target.value)])}>
              {works.map((project, i) => <option key={project.cover} value={i}>{project.name}</option>)}
            </select>
          </label>
          <button onClick={() => navigate(next)} aria-label={'Next project, ' + next.name}><ArrowRight size={17} /></button>
        </div>
      </header>
      <article key={active.cover} className="study-page">
        <section data-chapter="Overview" tabIndex={-1} className="study-overview">
          <div className="wrap case-lead">
            <div>
              <p className="eyebrow"><b /> Case study {number(index + 1)} / {active.discipline}</p>
              <h2 tabIndex={-1} id="study-title">{active.name}</h2>
              <p>{active.summary}</p>
              <button className="primary-button" onClick={() => jump('Preview')}>Try the preview <ArrowDown size={17} /></button>
            </div>
            <Gallery work={active} />
          </div>
          <div className="wrap story-pair">
            <h3>{study.title}</h3>
            <div className="story-text">
              <h4>The problem</h4><p>{study.problem}</p>
              <h4>Real-world challenge</h4><p>{study.constraint}</p>
              <h4>Proposed solution</h4><p>{active.approach}</p>
            </div>
          </div>
        </section>
        <section data-chapter="Preview" tabIndex={-1} className="preview-zone">
          <div className="wrap story-pair">
            <div><p className="eyebrow"><b /> Interactive preview</p>
              <h3>{study.prompt}</h3>
              <p className="demo-disclosure">This example runs locally with sample data.</p>
            </div>
            <ProjectPreview id={active.cover} />
          </div>
        </section>
        <section data-chapter="Build" tabIndex={-1} className="wrap build-story">
          <div className="story-pair">
            <div><p className="eyebrow"><b /> Development process</p><h3>Building {active.name}</h3></div>
            <ol className="story-text">
              {study.process.map(([label, description], i) => (
                <li key={label}><h4><span className="mono">0{i + 1}</span> {label}</h4><p>{description}</p></li>
              ))}
            </ol>
          </div>
          <p className="eyebrow"><b /> Technical architecture</p>
          <ol className="system-path">
            {study.architecture.map((part, i) =>
              <li key={part}>{part}{i < study.architecture.length - 1 && <ArrowRight size={22} />}</li>)}
          </ol>
          <div className="story-pair">
            <div>
              <h4>Technologies</h4>
              <ul className="tags">{(study.stack ?? active.tools).map(tool => <li key={tool}>{tool}</li>)}</ul>
              {study.stack && <p className="source-stack">Original portfolio tags · {active.tools.join(' / ')}</p>}
            </div>
            <div className="story-text">
              <h4>Implementation highlights</h4><p>{study.highlight}</p>
              <h4>Key features</h4>
              <ul className="feature-list">{study.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
            </div>
          </div>
        </section>
        <section data-chapter="Outcome" tabIndex={-1} className="outcome">
          <div className="wrap">
            <p className="eyebrow"><b /> Final outcome</p>
            <h3>{study.outcome}</h3>
            {active.cover === 'trailerflix' ?
              <button className="text-link" onClick={() => jump('Preview')}>Revisit the catalogue <ArrowUpRight size={17} /></button>
              : <a className="text-link" href={active.url} target="_blank" rel="noreferrer">
                {active.cover === 'safenet' ? 'SafeNet SOS repository' : active.url.includes('github.com') ? 'View on GitHub' : 'Open live demo'} <ArrowUpRight size={17} />
              </a>}
            {active.cover === 'safenet' && (
              <aside className="previous-work">
                <img src={artwork(active)} alt="Earlier SafeNet network monitoring dashboard" loading="lazy" />
                <div>
                  <p className="eyebrow"><b /> Earlier work / Network security</p>
                  <h4>Making network activity easier to see and investigate.</h4>
                  <p>SafeNet brings monitoring, intrusion detection and threat analysis into a shared dashboard. It connects real-time network activity with automated responses so someone reviewing an alert can see what happened and how the system reacted.</p>
                  <p className="source-stack">TypeScript / Node.js / Security / Monitoring</p>
                </div>
              </aside>
            )}
            <button className="next-story" onClick={() => navigate(next)}>
              <span className="mono">Next case study</span>
              <span>{next.name}</span><ArrowRight />
            </button>
          </div>
        </section>
      </article>
    </dialog>
  );
}
