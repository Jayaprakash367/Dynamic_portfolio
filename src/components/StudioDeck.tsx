import './studio.css';

export default function StudioDeck() {
  return (
    <figure className="print-deck">
      <div className="prints portrait-only">
        <div className="front-print">
          <div className="print-face">
            <div className="print-image">
              <img src="/portrait.jpg" alt="Jayaprakash K" className="portrait-print" width="958" height="1060" fetchPriority="high" />
            </div>
            <figcaption className="print-caption">
              <span>Jayaprakash K</span>
              <small className="mono">Tamil Nadu, India</small>
            </figcaption>
          </div>
        </div>
      </div>
    </figure>
  );
}
