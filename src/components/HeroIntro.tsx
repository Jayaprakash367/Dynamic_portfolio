import { useEffect, useState } from 'react';
import { ArrowDown, ArrowDownRight, ArrowUpRight, Globe2 } from 'lucide-react';
import Orbit from './Orbit';

const time = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: true,
});

function LocalTime() {
  const [clock, setClock] = useState(() => time.format(new Date()));
  useEffect(() => {
    const interval = window.setInterval(() => setClock(time.format(new Date())), 10000);
    return () => clearInterval(interval);
  }, []);
  return (
    <div className="local-time mono">
      <Globe2 size={16} strokeWidth={1.45} />
      Tamil Nadu, India <span>{clock} IST</span>
    </div>
  );
}

export default function HeroIntro() {
  return (
    <section className="hero" id="hero">
      <div className="wrap hero-layout">
        <div className="hero-copy">
          <div className="availability mono">
            <i /> Available for opportunities
          </div>
          <h1>
            <span>Ideas into</span>{' '}
            <em>impact<span>.</span></em>
          </h1>
          <p>
            I’m <strong>Jayaprakash K</strong>, an AI engineer and full stack
            developer in Tamil Nadu, India. I build tools that help people see
            patterns, protect their privacy and get things done.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#journey">
              Explore my work <ArrowDownRight size={18} />
            </a>
            <a className="text-link" href="#about">
              About me <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
        <Orbit />
        <div className="hero-bottom">
          <a className="scroll-link mono" href="#journey">
            <span><ArrowDown size={16} /></span> Scroll to explore
          </a>
          <LocalTime />
        </div>
      </div>
    </section>
  );
}
