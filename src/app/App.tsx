import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ArrowUp,
  Menu,
  X,
  Gamepad2,
  Terminal,
  Asterisk,
  Play,
  Pause,
} from 'lucide-react';
import HeroIntro from '../components/HeroIntro';
import Toolkit from '../components/Toolkit';
import StudyReader from '../components/StudyReader';
import Experience from '../sections/Experience';
import { useLenis } from '../lib/useLenis';
import ProjectCollection from '../sections/ProjectCollection';
import FeaturedJourney from '../components/FeaturedJourney';
import Connect from '../sections/Connect';
const BubblePop = lazy(() => import('../components/BubblePop'));
const CyberTerminal = lazy(() => import('../components/CyberTerminal'));
import About from '../sections/About';

const nav = [
  ['Home', 'hero'],
  ['Work', 'journey'],
  ['About', 'about'],
  ['Skills', 'skills'],
  ['Experience', 'experience'],
];
const fields = [
  'Artificial intelligence',
  'Full stack development',
  'Cybersecurity',
  'Data science',
];

function Brand() {
  return (
    <a className="brand" href="#hero" aria-label="Jayaprakash K, home">
      <img src="/jp.svg" width="42" height="32" alt="" />
      Jayaprakash K
    </a>
  );
}

export default function App() {
  const [menu, setMenu] = useState(false);
  const [game, setGame] = useState(false);
  const [terminal, setTerminal] = useState(false);
  const [active, setActive] = useState('hero');
  const [paused, setPaused] = useState(false);
  useLenis();
  const root = useRef<HTMLDivElement>(null);
  const topbar = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!menu) return;
    topbar.current?.querySelector<HTMLAnchorElement>('nav a')?.focus({ preventScroll: true });
    const dismiss = (event: Event) => {
      if (!topbar.current?.contains(event.target as Node)) setMenu(false);
    };
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
    };
  }, [menu]);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === 'k' &&
        !document.querySelector('dialog[open]:not(.terminal)')
      ) {
        event.preventDefault();
        setMenu(false);
        setTerminal((open) => !open);
      }
      if (event.key === 'Escape' && menuButton.current?.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        menuButton.current.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    const sections = root.current!.querySelectorAll<HTMLElement>('section[id]');
    const onScroll = () => {
      let current = 'hero';
      for (const section of sections) {
        if (section.getBoundingClientRect().top > innerHeight * .35) break;
        current = section.id;
      }
      if (window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2) current = 'contact';
      setActive(current === 'works' ? 'journey' : current === 'education' ? 'experience' : current);
      topbar.current?.classList.toggle('scrolled', window.scrollY > 30);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <div ref={root}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="topbar" ref={topbar} onClick={(e) => {
        if ((e.target as Element).closest('a')) setMenu(false);
      }}>
        <div className="wrap nav-inner">
          <Brand />
          <nav
            id="primary-nav"
            className={menu ? 'nav-links is-open' : 'nav-links'}
            aria-label="Main navigation"
          >
            {nav.map(([label, id]) => (
              <a
                key={id}
                href={'#' + id}
                aria-current={active === id ? 'location' : undefined}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="nav-actions">
            <button className="terminal-link" title="Open terminal (Ctrl / ⌘ K)"
              aria-label="Open terminal" onClick={() => { setMenu(false); setTerminal(true); }}>
              <Terminal size={18} />
            </button>
            <a
              href="#contact"
              className="nav-contact"
              aria-current={active === 'contact' ? 'location' : undefined}
            >
              Let’s talk <ArrowUpRight size={15} />
            </a>
            <button
              ref={menuButton}
              className="menu-button"
              aria-label={menu ? 'Close navigation' : 'Open navigation'}
              aria-expanded={menu}
              aria-controls="primary-nav"
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>
      </header>
      <main id="main">
        <HeroIntro />
        <div className="discipline-strip">
          <div
            className="ticker"
            style={paused ? { animationPlayState: 'paused' } : undefined}
          >
            {[0, 1].map((copy) => (
              <div className="ticker-copy" key={copy} aria-hidden={copy === 1}>
                {fields.map((field) => (
                  <span key={field}>
                    <Asterisk size={19} />
                    {field}
                  </span>
                ))}
              </div>
            ))}
          </div>
          <button
            className="ticker-toggle"
            aria-label={
              paused
                ? 'Resume scrolling disciplines'
                : 'Pause scrolling disciplines'
            }
            onClick={() => setPaused(!paused)}
          >
            {paused ? <Play size={12} /> : <Pause size={12} />}
          </button>
        </div>
        <FeaturedJourney />
        <ProjectCollection />
        <About />
        <Toolkit />
        <Experience />
        <section id="education" className="education page-section">
          <div className="wrap">
            <div className="section-lead">
              <div>
                <p className="eyebrow">
                  <b />
                  Education
                </p>
                <h2>
                  Academic <em>journey.</em>
                </h2>
              </div>
            </div>
            <article className="education-row">
              <span className="mono">2022 — 2026</span>
              <div>
                <h3>Bachelor of Engineering in Computer Science</h3>
                <p className="school">
                  PPG Institute of Technology, Coimbatore
                </p>
                <p>
                  I focused on web development and AI, built Scannon.AI and a
                  hospital management system, contributed to open source on
                  GitHub, and took part in hackathons and technical events.
                </p>
              </div>
            </article>
            <article className="education-row">
              <span className="mono">2020 — 2022</span>
              <div>
                <h3>Higher Secondary Education</h3>
                <p className="school">
                  AGN Matric Higher Secondary School, Konganapuram
                </p>
                <p>
                  Computer science and mathematics gave me a foundation in
                  programming and logical thinking.
                </p>
              </div>
            </article>
          </div>
        </section>
        <Connect />
      </main>
      <footer>
        <div className="wrap foot">
          <Brand />
          <div>
            <button onClick={() => setGame(true)}>
              <Gamepad2 size={16} />
              Bubble Pop
            </button>
            <button onClick={() => setTerminal(true)}>
              <Terminal size={15} />
              Terminal
            </button>
            <a href="#hero">
              Back to top <ArrowUp size={15} />
            </a>
          </div>
        </div>
      </footer>
      <StudyReader />
      <Suspense fallback={null}>
        {game && <BubblePop close={() => setGame(false)} />}
        {terminal && <CyberTerminal isOpen onClose={() => setTerminal(false)} />}
      </Suspense>
    </div>
  );
}
