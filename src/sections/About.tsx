import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, MapPin, Plus } from 'lucide-react';
import { works } from '../data/collection';
import './about.css';

const fields = [
  {
    name: 'Artificial Intelligence',
    text: 'Exploring machine learning, intelligent automation, computer vision, and AI-powered solutions that address practical problems.',
    tools: 'Python · TensorFlow.js · OpenCV',
  },
  {
    name: 'Full Stack Development',
    text: 'Building responsive interfaces, scalable application logic, and connected digital experiences using modern web technologies.',
    tools: 'React · Node.js · Flask · MySQL',
  },
  {
    name: 'Cybersecurity',
    text: 'Exploring secure application development, privacy protection, sensitive information detection, and digital security.',
    tools: 'Python · Linux · Cryptography',
  },
  {
    name: 'Data Science',
    text: 'Transforming raw information into meaningful insights through data analysis, visualization, and predictive modeling.',
    tools: 'Python · SQL · Scikit-learn',
  },
];

const twoDigits = (count: number) => String(count).padStart(2, '0');
const stats = [
  ['Projects', twoDigits(works.length)],
  ['Technologies', '15+'],
  ['Domains', twoDigits(fields.length)],
];

function Expertise() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <div className="about-index">
      <h3>What I <em>explore.</em></h3>
      {fields.map(({ name, text, tools }, index) => {
        const open = active === index;
        const id = `about-field-${index}`;
        return (
          <div className="about-field" key={name}>
            <h4>
              <button type="button" id={id} aria-expanded={open} aria-controls={id + '-body'}
                onClick={() => setActive(open ? null : index)}>
                <span className="mono" aria-hidden="true">{twoDigits(index + 1)}</span>
                <span>{name}</span>
                <Plus size={21} strokeWidth={1.45} aria-hidden="true" />
              </button>
            </h4>
            <div className="about-answer" role="region" id={id + '-body'} aria-labelledby={id} aria-hidden={!open}>
              <div>
                <p>{text}</p>
                <p className="mono">{tools}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function About() {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = section.current!;
    if (!('IntersectionObserver' in window)) return;
    let disposed = false;
    let cleanup: (() => void) | undefined;
    // Load the motion library only as the reader approaches this section.
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      import('./aboutMotion').then(({ animateAbout }) => {
        if (!disposed) cleanup = animateAbout(root);
      }).catch(() => { /* The static layout is readable without motion. */ });
    }, { rootMargin: '65% 0px' });
    observer.observe(root);
    return () => {
      disposed = true;
      observer.disconnect();
      cleanup?.();
    };
  }, []);

  return (
    <section id="about" ref={section} className="about" aria-labelledby="about-heading">
      <div className="wrap">
        <div className="about-spread">
          <header className="about-title">
            <p className="mono">01 <span aria-hidden="true" /> About me</p>
            <h2 id="about-heading">
              <span><span>Behind the</span></span>{' '}
              <span><em>code.</em></span>
            </h2>
          </header>
          <figure className="about-photo">
            <div className="about-frame">
              <div className="about-photo-circle" aria-hidden="true" />
              <div className="about-photo-ring about-photo-ring-one" aria-hidden="true" />
              <div className="about-photo-ring about-photo-ring-two" aria-hidden="true" />
              <div className="about-photo-ring about-photo-ring-three" aria-hidden="true" />
              <img src="/portrait-cutout.png" width="1191" height="1319" loading="lazy" decoding="async"
                alt="Jayaprakash Kumar wearing a blazer and looking to the side" />
            </div>
            <figcaption className="mono">
              <span>Jayaprakash Kumar</span>
              <span>Developer / Creative Technologist</span>
              <span><MapPin size={14} aria-hidden="true" /> Tamil Nadu, India</span>
            </figcaption>
          </figure>
          <div className="about-narrative">
            <div className="about-bio">
              <p>I’m <strong>Jayaprakash</strong>, a developer exploring the intersection of artificial intelligence, design, and technology.</p>
              <p>I build digital experiences that turn complex problems into practical, meaningful solutions. My interests span artificial intelligence, full-stack development, cybersecurity, and data-driven technologies.</p>
              <p>From protecting sensitive information with <a href="#case/scannon">Scannon.AI</a> to coordinating hospital visits with my <a href="#case/hospital">Hospital Management System</a>, I approach every project with curiosity, creativity, and a focus on real-world impact.</p>
            </div>
            <dl className="about-numbers">
              {stats.map(([label, value]) => (
                <div key={label}>
                  <dt className="mono">{label}</dt>
                  <dd><span>{value}</span></dd>
                </div>
              ))}
            </dl>
            <Expertise />
          </div>
        </div>
        <div className="about-close">
          <p><em>Curiosity</em> drives the idea.<br />Technology brings it to <em>life.</em></p>
          <div>
            <a href="#works">Explore my work <ArrowUpRight aria-hidden="true" size={18} /></a>
            <a href="#contact">Let’s connect <ArrowUpRight aria-hidden="true" size={18} /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
