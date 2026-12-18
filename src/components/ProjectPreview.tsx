import { useState } from 'react';
import { Check, Heart, Monitor, Smartphone, ShieldCheck, RotateCcw, ArrowRight } from 'lucide-react';
import type { ProjectId } from '../data/collection';
import './previews.css';

function Privacy() {
  const [split, setSplit] = useState(30);
  return (
    <div className="privacy-demo">
      <div className="privacy-frame">
        <div className="privacy-badge"><span>VISITOR</span><strong>Alex Morgan</strong><span>PASS 052 · STUDIO</span></div>
        <div className="mask-demo" style={{ width: split + '%' }} />
        <input type="range" value={split} onChange={e => setSplit(+e.target.value)} aria-label="Masked portion of the frame" />
      </div>
      <div className="demo-meta mono"><span>Masked · {split}%</span> Original</div>
    </div>
  );
}

function Appointments() {
  const [time, setTime] = useState('10:30');
  const [booked, setBooked] = useState(false);
  return (
    <div className="clinic-demo">
      <span className="mono">Outpatient · Tuesday</span>
      <strong>Choose a time</strong>
      <div className="demo-options">
        {['09:00','09:30','10:00','10:30','11:00','11:30'].map(t =>
          <button key={t} disabled={booked || t === '09:30' || t === '11:00'}
            aria-pressed={t === time} onClick={() => setTime(t)}>{t}</button>)}
      </div>
      <p role="status">{booked ? 'Sample booking confirmed for ' + time + '.' : 'General medicine · 30 minutes'}</p>
      <button className="demo-action" onClick={() => setBooked(!booked)}>
        {booked ? <>Start again <RotateCcw size={15} /></> : <>Confirm {time} <Check size={16} /></>}
      </button>
    </div>
  );
}

function Scent() {
  const [layer, setLayer] = useState(0);
  const [bag, setBag] = useState(false);
  return (
    <div className="scent-demo">
      <span className="mono">LUMORA / 01</span>
      <strong>Ocean Breeze</strong>
      <div className="demo-options">
        {['Top', 'Heart', 'Base'].map((name,i) =>
          <button key={name} aria-pressed={i === layer} onClick={() => setLayer(i)}>{name}</button>)}
      </div>
      <p key={layer} aria-live="polite">{['Bergamot, lemon and sea salt', 'Aquatic accords and white musk', 'Cedarwood and amber'][layer]}</p>
      <button className="demo-action" onClick={() => setBag(!bag)} aria-pressed={bag}>
        {bag ? 'Remove from bag' : 'Add to bag'} · ₹1,299
      </button>
    </div>
  );
}

function SafeNet() {
  const [offline, setOffline] = useState(false);
  const [preview, setPreview] = useState(false);
  return (
    <div className="sos-demo">
      <span className="mono">SafeNet / Simulation only</span>
      <strong>Alert routing</strong>
      <div className="demo-options">
        {['Online', 'Offline'].map((mode, i) =>
          <button key={mode} aria-pressed={offline === Boolean(i)}
            onClick={() => { setOffline(Boolean(i)); setPreview(false); }}>{mode}</button>)}
      </div>
      <button className="demo-action" onClick={() => setPreview(!preview)}>
        <ShieldCheck size={18} /> {preview ? 'Reset simulation' : 'Preview route'}
      </button>
      <p role="status">{preview ? (offline ? 'SMS fallback selected. ' : 'App alert selected. ') + 'Nothing was sent.' : 'No calls, messages or location access.'}</p>
    </div>
  );
}

function Risk() {
  const [cutoff, setCutoff] = useState(65);
  const scores = [18,43,74,26,84,47,63,28,92,42,34,54];
  return (
    <div className="risk-demo">
      <span className="mono">Synthetic transactions · 12</span>
      <strong aria-live="polite">{scores.filter(s => s >= cutoff).length} for review</strong>
      <div className="score-bars" aria-hidden="true">
        {scores.map(score => <i key={score} data-flag={score >= cutoff} style={{ height: score + '%' }} />)}
        <b style={{ bottom: cutoff + '%' }} />
      </div>
      <label>Review threshold · {cutoff} / 100
        <input type="range" value={cutoff} onChange={e => setCutoff(+e.target.value)} />
      </label>
    </div>
  );
}

function Careers() {
  const choices = [
    ['Design', 'Product designer', 'UX researcher', 'Frontend developer'],
    ['Data', 'Data analyst', 'ML engineer', 'Data engineer'],
    ['Systems', 'Platform engineer', 'Cloud engineer', 'Network architect'],
  ];
  const [area, setArea] = useState(0);
  return (
    <div>
      <span className="mono">Explore by interest</span>
      <div className="demo-options">{choices.map(([name], i) =>
        <button key={name} aria-pressed={area === i} onClick={() => setArea(i)}>{name}</button>)}
      </div>
      <ol className="match-list" aria-live="polite">
        {choices[area].slice(1).map((title, i) =>
          <li key={title}><span className="mono">0{i + 1}</span> {title}</li>)}
      </ol>
    </div>
  );
}

function Catalogue() {
  const [index, setIndex] = useState(0);
  const [details, setDetails] = useState(false);
  const films = [
    ['Event Horizon 07', 'A signal draws a crew beyond their last point of contact.', '/orbit.webp'],
    ['In Transit', 'A journey through the city with one last delivery to make.', '/studies/trailerflix.jpg'],
    ['The Collector', 'A search for the landscapes behind a collection of images.', '/studies/wallvault.jpg'],
  ];
  const [name, synopsis, image] = films[index];
  return (
    <div className="film-demo" style={{ backgroundImage: 'linear-gradient(0deg,#050509 5%, #04040ac9 53%,transparent), url(' + image + ')' }}>
      <span className="mono">TrailerFlix · 0{index + 1} / 03</span>
      <strong key={name}>{name}</strong>
      {details && <p>{synopsis}</p>}
      <div className="demo-options">
        <button onClick={() => setDetails(!details)}>{details ? 'Back to browse' : 'Show details'}</button>
        <button onClick={() => { setIndex((index + 1) % films.length); setDetails(false); }}>Next title <ArrowRight size={14} /></button>
      </div>
    </div>
  );
}

function Wallpaper() {
  const [mobile, setMobile] = useState(false);
  const [saved, setSaved] = useState(false);
  return (
    <div className="wall-demo">
      <div className={'wall-surface' + (mobile ? ' phone' : '')} />
      <div className="demo-options">
        <button aria-pressed={!mobile} onClick={() => setMobile(false)}><Monitor size={16} /> Desktop</button>
        <button aria-pressed={mobile} onClick={() => setMobile(true)}><Smartphone size={16} /> Phone</button>
        <button aria-label="Save wallpaper" aria-pressed={saved} onClick={() => setSaved(!saved)}>
          <Heart size={16} fill={saved ? 'currentColor' : 'none'} />
        </button>
      </div>
    </div>
  );
}

function Debug() {
  const [op, setOp] = useState('<');
  const [result, setResult] = useState('');
  function run() {
    let sum = 0;
    for (let n = 1; op === '<' ? n < 3 : n <= 3; n++) sum += n;
    setResult(sum === 6 ? 'Passed · 1 + 2 + 3 = 6' : 'Got 3, expected 6. Is the last number included?');
  }
  return (
    <div className="debug-demo">
      <span className="mono">Challenge 01 · Sum 1 to 3</span>
      <pre><code>{'sum = 0\nfor (n = 1; n '}
        <select value={op} aria-label="Comparison operator" onChange={e => { setOp(e.target.value); setResult(''); }}>
          <option>{'<'}</option><option>{'<='}</option>
        </select>
        {' 3; n++)\n  sum += n'}</code></pre>
      <button className="demo-action" onClick={run}>Run example <ArrowRight size={14} /></button>
      <p role="status">{result || 'Expected output · 6'}</p>
    </div>
  );
}

const demos = {
  scannon: Privacy, hospital: Appointments, lumora: Scent, safenet: SafeNet, fraud: Risk,
  career: Careers, trailerflix: Catalogue, wallvault: Wallpaper, debug: Debug,
};

export default function ProjectPreview({ id }: { id: ProjectId }) {
  const Demo = demos[id];
  return <div className="demo"><Demo /></div>;
}
