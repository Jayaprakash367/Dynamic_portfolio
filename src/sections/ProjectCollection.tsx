import { lazy, Suspense, useState } from 'react';
import { ArrowUpRight, ArrowDown, Minus } from 'lucide-react';
import { works, type Work } from '../data/collection';
const WorkStory = lazy(() => import('../components/WorkStory'));

const filters = ['All', 'AI & data', 'Web development', 'Security'] as const;
export default function ProjectCollection() {
  const [all, setAll] = useState(false);
  const [filter, setFilter] = useState<(typeof filters)[number]>('All');
  const [active, setActive] = useState<Work | null>(null);
  const [preview, setPreview] = useState(works[0]);
  const filtered = works.filter(
    (w) => filter === 'All' || w.category === filter,
  );
  const displayed = all || filter !== 'All' ? filtered : filtered.slice(0, 3);
  return (
    <section id="works" className="page-section wrap">
      <div className="section-lead">
        <div>
          <p className="eyebrow">
            <b /> Project index
          </p>
          <h2>
            Selected <em>work.</em>
          </h2>
        </div>
        <p className="section-intro">
          A closer look at what I’ve built across AI, full stack development and
          security.
        </p>
      </div>
      <div className="filter-row">
        <div className="filter-list" role="group" aria-label="Filter projects">
          {filters.map((f) => (
            <button
              key={f}
              aria-pressed={filter === f}
              onClick={() => {
                setFilter(f);
                setPreview(works.find((w) => f === 'All' || w.category === f)!);
              }}
            >
              {f}
            </button>
          ))}
        </div>
        <span className="mono count" aria-live="polite">
          {String(displayed.length).padStart(2, '0')} / 09 projects
        </span>
      </div>
      <div className="archive-layout">
        <aside className="archive-preview" aria-hidden="true">
          <figure key={preview.cover}>
            <img src={'/projects/' + preview.cover + '.jpg'} alt="" loading="lazy" decoding="async" />
            <figcaption>
              <span className="mono">{preview.discipline}</span>
              <p>{preview.summary}</p>
            </figcaption>
          </figure>
        </aside>
        <div className="project-grid">
          {displayed.map((w) => (
            <button
              key={w.cover}
              className="project-card"
              data-preview={preview === w}
              onFocus={() => setPreview(w)}
              onPointerEnter={() => setPreview(w)}
              onClick={() => setActive(w)}
            >
              <div className={'cover cover-' + w.cover}>
                <img
                  src={'/projects/' + w.cover + '.jpg'}
                  alt=""
                  loading="lazy"
                  width="1376"
                  height="768"
                />
              </div>
              <div className="card-type mono">
                <span>
                  {String(works.indexOf(w) + 1).padStart(2, '0')} /{' '}
                  {w.discipline}
                </span>
                <ArrowUpRight size={18} />
              </div>
              <h3>{w.name}</h3>
              <p>{w.summary}</p>
            </button>
          ))}
        </div>
      </div>
      {filter === 'All' && (
        <button
          className="outline-button more"
          aria-expanded={all}
          onClick={() => {
            setAll(!all);
            if (all) setPreview(works[0]);
          }}
        >
          {all ? 'Show selected projects' : 'Explore all nine projects'}{' '}
          {all ? <Minus size={16} /> : <ArrowDown size={16} />}
        </button>
      )}
      <Suspense fallback={null}>{active && <WorkStory active={active} close={() => setActive(null)} />}</Suspense>
    </section>
  );
}
