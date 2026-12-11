import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  ArrowUp,
  Menu,
  X,
  MapPin,
  Plus,
  Gamepad2,
  Terminal,
  Asterisk,
  Play,
  Pause,
} from 'lucide-react';
import StudioDeck from '../components/StudioDeck';
import ProjectCollection from '../sections/ProjectCollection';
import FeaturedJourney from '../components/FeaturedJourney';
import Connect from '../sections/Connect';
const BubblePop = lazy(() => import('../components/BubblePop'));
const CyberTerminal = lazy(() => import('../components/CyberTerminal'));
import { interests, skills } from '../data/collection';

const nav = [
  ['Work', 'works'],
  ['About', 'about'],
  ['Expertise', 'skills'],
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
      <span className="brand-mark" aria-hidden="true">
        ✳
      </span>{' '}
      Jayaprakash K<span className="brand-dot">.</span>
    </a>
  );
}

export default function App() {
  const [menu, setMenu] = useState(false);
  const [game, setGame] = useState(false);
  const [terminal, setTerminal] = useState(false);
  const [active, setActive] = useState('hero');
  const [paused, setPaused] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === 'k' &&
        !document.querySelector('dialog[open]')
      ) {
        event.preventDefault();
        setTerminal((open) => !open);
      }
      if (event.key === 'Escape') setMenu(false);
    };
    window.addEventListener('keydown', onKey);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: '-10% 0px -60% 0px' },
    );
    root.current
      ?.querySelectorAll('section[id]')
      .forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <div ref={root}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="topbar">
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
                onClick={() => setMenu(false)}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="nav-actions">
            <a
              href="#contact"
              className="nav-contact"
              onClick={() => setMenu(false)}
            >
              Let’s talk <ArrowUpRight size={15} />
            </a>
            <button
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
        <section className="hero wrap" id="hero">
          <div className="hero-copy">
            <div className="availability mono">
              <i /> Available for opportunities
            </div>
            <h1>
              Ideas into
              <br />
              <em>impact.</em>
            </h1>
            <p>
              I’m <strong>Jayaprakash K</strong>, an AI engineer and full stack
              developer in Tamil Nadu, India. I build tools that help people see
              patterns, protect their privacy and get things done.
            </p>
            <div className="hero-actions">
              <a className="primary-button" href="#works">
                Explore my work <ArrowDownRight size={18} />
              </a>
              <a className="text-link" href="#about">
                About me <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
          <StudioDeck />
          <div className="hero-bottom"><span>AI ENGINEER / FULL STACK DEVELOPER</span><a href="#journey">Scroll to explore <ArrowDownRight size={15} /></a></div>
        </section>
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
        <section id="about" className="about page-section">
          <div className="wrap about-grid">
            <figure className="portrait">
              <img
                src="/portrait.jpg"
                width="958"
                height="1060"
                alt="Jayaprakash K outdoors"
                loading="lazy"
              />
              <figcaption className="mono">
                <MapPin size={14} /> Tamil Nadu, India
              </figcaption>
            </figure>
            <div className="about-copy">
              <p className="eyebrow">
                <b />
                About me
              </p>
              <h2>
                Behind the <em>code.</em>
              </h2>
              <p className="dek">
                I’m Jayaprakash. I work where AI, web development and
                cybersecurity meet.
              </p>
              <p>
                I like projects that start with a practical question. Can a live
                video hide someone’s private details? Can one tool make a
                hospital visit easier to coordinate? Those questions led me to
                Scannon.AI and my hospital management project.
              </p>
              <dl className="about-stats">
                <div>
                  <dt>Projects</dt>
                  <dd>9</dd>
                </div>
                <div>
                  <dt>Technologies</dt>
                  <dd>15+</dd>
                </div>
                <div>
                  <dt>Domains</dt>
                  <dd>4</dd>
                </div>
              </dl>
              <h3>Areas of interest</h3>
              <div className="interests">
                {interests.map(([name, desc]) => (
                  <details key={name}>
                    <summary>
                      {name}
                      <Plus size={15} />
                    </summary>
                    <p>{desc}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section id="skills" className="page-section wrap">
          <div className="section-lead">
            <div>
              <p className="eyebrow">
                <b />
                Expertise
              </p>
              <h2>
                My <em>toolkit.</em>
              </h2>
            </div>
            <p className="section-intro">
              The languages, frameworks and tools I use, with my own assessment
              of familiarity.
            </p>
          </div>
          <div className="skill-list">
            {skills.map((group, i) => (
              <details key={group.name} open={i === 0}>
                <summary>
                  <span className="mono">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{group.name}</h3>
                  <Plus size={20} />
                </summary>
                <div className="skill-items">
                  {group.items.map(([name, pct]) => (
                    <div key={name}>
                      <p>
                        {name}
                        <span className="mono">{pct}%</span>
                      </p>
                      <meter
                        value={pct}
                        min={0}
                        max={100}
                        aria-label={name + ' familiarity'}
                      />
                    </div>
                  ))}
                </div>
              </details>
            ))}
          </div>
        </section>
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
      <Suspense fallback={null}>
        {game && <BubblePop close={() => setGame(false)} />}
        {terminal && <CyberTerminal isOpen onClose={() => setTerminal(false)} />}
      </Suspense>
    </div>
  );
}
