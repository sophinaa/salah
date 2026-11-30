import { Link } from 'react-router';
import { Icon } from '../components/Icon.jsx';
import { PrayerScene } from '../components/PrayerScene.jsx';
import { PrayerTimesCard } from '../components/PrayerTimesCard.jsx';
import { JourneyList, useJourney } from '../components/Journey.jsx';
import { useTitle } from '../hooks.js';

/**
 * Home: open with something to explore. The interactive prayer scene is the main
 * experience; the first action is to explore a prayer, with background reading
 * alongside. The learning path follows for anyone who wants a guided order.
 */
export default function Home() {
  useTitle(null);
  const { steps } = useJourney();
  const done = steps.filter((s) => s.done).length;

  return (
    <div className="container home">
      <PrayerTimesCard />
      <header className="home-intro">
        <p className="greeting">As-salamu ‘alaykum</p>
        <h1 id="page-title" tabIndex={-1}>
          Learn salah, step by step.
        </h1>
        <p className="lede">Tap a position to see how it is done, then follow the full prayer at your own pace.</p>
        <div className="home-actions">
          <Link className="btn btn-primary btn-lg" to="/guide">
            Explore a prayer <Icon name="next" />
          </Link>
          <Link className="btn btn-secondary btn-lg" to="/learn">
            Background reading
          </Link>
        </div>
      </header>

      <PrayerScene />

      <section className="home-path" aria-labelledby="path-h">
        <div className="path-head">
          <h2 id="path-h">Your path</h2>
          <p className="path-count">
            {done} of {steps.length} done
          </p>
        </div>
        <JourneyList />
        <p className="shared-plain">
          The four madhhabs share the same foundations of salah. Their differences are mainly in particular movements, recitations and classifications of rulings.
        </p>
      </section>
    </div>
  );
}
