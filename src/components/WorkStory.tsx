import { ArrowUpRight } from 'lucide-react';
import type { Work } from '../data/collection';
import PortfolioDialog from './PortfolioDialog';
export default function WorkStory({
  active,
  close,
}: {
  active: Work;
  close: () => void;
}) {
  return (
    <PortfolioDialog label={active.name} close={close}>
      <div className={'cover modal-cover cover-' + active.cover}>
        <img
          src={'/projects/' + active.cover + '.jpg'}
          alt={active.name + ' project artwork'}
        />
      </div>
      <div className="dialog-copy">
        <p className="eyebrow">
          <b />
          {active.discipline}
        </p>
        <h2>{active.name}</h2>
        <p className="dek">{active.summary}</p>
        <p>{active.approach}</p>
        <ul className="tags">
          {active.tools.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <a
          className="primary-button"
          href={active.url}
          target="_blank"
          rel="noreferrer"
        >
          {active.url.includes('github.com')
            ? 'View on GitHub'
            : 'Open live demo'}
          <ArrowUpRight size={17} />
        </a>
      </div>
    </PortfolioDialog>
  );
}
