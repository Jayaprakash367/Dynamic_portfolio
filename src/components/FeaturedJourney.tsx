import { lazy, Suspense, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { works, type Work } from '../data/collection';
const WorkStory = lazy(() => import('./WorkStory'));
import './journey.css';

export default function FeaturedJourney() {
  const [active, setActive] = useState<Work | null>(null);
  return <div className="journey" id="journey">
    <div className="journey-intro wrap"><span className="journey-label">A selection of work / 2024—2026</span><h2>Ideas made <em>real.</em></h2><p>From a question to something you can use. Explore a few projects close to my heart.</p></div>
    {works.slice(0, 3).map((work, index) => <article className="journey-panel" key={work.cover}>
      <div className="journey-image"><img src={'/projects/' + work.cover + '.jpg'} alt="" loading="lazy" /></div>
      <div className="journey-content"><span className="journey-label">0{index + 1} / {work.discipline}</span><h3>{work.name}</h3><p>{work.summary}</p><div className="journey-tags">{work.tools.slice(0, 3).map(tool => <span key={tool}>{tool}</span>)}</div><button onClick={() => setActive(work)}>Explore the project <ArrowUpRight size={18} /></button></div>
      <span className="journey-number" aria-hidden="true">0{index + 1}</span>
    </article>)}
    <Suspense fallback={null}>{active && <WorkStory active={active} close={() => setActive(null)} />}</Suspense>
  </div>;
}
