import { Link } from 'react-router';
import { StarMark } from '../components/Icon.jsx';
import { MovementLoop } from '../components/MovementLoop.jsx';
import { JourneyList, useJourney } from '../components/Journey.jsx';
import { useTitle } from '../hooks.js';

/**
 * The home page is deliberately short: a welcome, one moving figure, and a
 * clear path to follow. Everything else lives one step further in.
 */
export default function Home() {
  useTitle(null);
  const { current } = useJourney();
  const started = current?.id !== 'madhhabs';

  return (
    <>
      <section className="hero pattern-bg" aria-labelledby="page-title">
        <div className="hero-grid">
          <div className="hero-inner">
            <p className="eyebrow hero-eyebrow">
              <StarMark className="inline-star" /> A calm guide to salah
            </p>
            <h1 id="page-title" tabIndex={-1}>
              Learn to Pray <em>With Understanding</em>
            </h1>
            <p className="lede">
              Explore the four Sunni schools of Islamic law, understand their differences and follow a clear, step-by-step prayer guide.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary btn-large" to="/madhhabs">
                Explore the Four Madhhabs
              </Link>
              <Link className="btn btn-secondary btn-large" to="/guide">
                Start the Prayer Guide
              </Link>
            </div>
          </div>
          <MovementLoop />
        </div>
      </section>

      <section className="section narrow-section" aria-labelledby="path-h">
        <div className="section-head">
          <h2 id="path-h">{started ? 'Your path' : 'Where to begin'}</h2>
          <p>Five gentle steps. Take them in order, at your own pace — your progress is saved on this device.</p>
        </div>
        <JourneyList />
      </section>

      <section className="section narrow-section">
        <div className="shared-note">
          <StarMark className="note-star" />
          <p>
            The four madhhabs share the same foundations of salah. Their differences are mainly in particular movements, recitations and classifications of rulings.
          </p>
        </div>
      </section>
    </>
  );
}
