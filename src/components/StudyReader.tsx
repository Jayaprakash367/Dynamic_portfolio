import { lazy, Suspense, useEffect, useState } from 'react';
import { works, type Work } from '../data/collection';

const WorkStory = lazy(() => import('./WorkStory'));

function readLocation() {
  return works.find((work) => location.hash === '#case/' + work.cover);
}

// Opening adds one entry. Browsing within the reader replaces that entry so
// Back always returns to the gallery with its original filter and position.
export default function StudyReader() {
  const [active, setActive] = useState(readLocation);
  useEffect(() => {
    function onHash(event: HashChangeEvent) {
      const project = readLocation();
      if (project && !new URL(event.oldURL).hash.startsWith('#case/')) {
        history.replaceState({ fromGallery: true }, '');
      }
      setActive(project);
    }
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  function navigate(work: Work) {
    history.replaceState(history.state, '', '#case/' + work.cover);
    setActive(work);
  }

  function close() {
    if (history.state?.fromGallery) {
      history.back();
    } else {
      history.replaceState(null, '', '#works');
      setActive(undefined);
      requestAnimationFrame(() => document.getElementById('works')?.scrollIntoView({ behavior: 'instant' }));
    }
  }

  if (!active) return null;
  return (
    <Suspense fallback={<div className="reader-loading" role="status">Opening {active.name}…</div>}>
      <WorkStory active={active} close={close} navigate={navigate} />
    </Suspense>
  );
}
