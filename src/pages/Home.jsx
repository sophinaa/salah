import { Link } from 'react-router';
import { Icon } from '../components/Icon.jsx';
import { MovementLoop } from '../components/MovementLoop.jsx';
import { JourneyList, useJourney } from '../components/Journey.jsx';
import { useTitle } from '../hooks.js';

/** A small ring showing how many of the five path steps are done. */
function ProgressRing({ done, total }) {
  const r = 26;
  const c = 2 * Math.PI * r;
  return (
    <svg className="ring" viewBox="0 0 64 64" role="img" aria-label={`${done} of ${total} steps done`}>
      <circle className="ring-track" cx="32" cy="32" r={r} />
      <circle className="ring-fill" cx="32" cy="32" r={r} strokeDasharray={c} strokeDashoffset={c * (1 - done / total)} />
      <text x="32" y="37" textAnchor="middle" className="ring-text">
        {done}/{total}
      </text>
    </svg>
  );
}

/**
 * Home: an app-style dashboard. One "Continue" card always points at the next
 * step; the path below shows the whole journey.
 */
export default function Home() {
  useTitle(null);
  const { steps, current } = useJourney();
  const done = steps.filter((s) => s.done).length;
  const started = done > 0;

  const cta = !current
    ? { to: '/practise', title: 'Keep practising', text: 'You have completed every step. Revisit any time.', label: 'Practise' }
    : { to: current.to, title: current.title, text: current.text, label: started ? 'Continue' : 'Start here' };

  return (
    <div className="container home">
      <div className="home-grid">
        <div className="home-intro">
          <p className="greeting">As-salamu ‘alaykum</p>
          <h1 id="page-title" tabIndex={-1}>
            Learn salah, step by step.
          </h1>
          <p className="lede">A calm guide for new Muslims and beginners, following one of the four Sunni schools.</p>
        </div>
        <MovementLoop />
        <div className="home-cta">
          <Link to={cta.to} className="continue-card">
            <ProgressRing done={done} total={steps.length} />
            <span className="continue-body">
              <span className="continue-label">{started ? 'Up next' : 'Begin here'}</span>
              <span className="continue-title">{cta.title}</span>
              <span className="continue-text">{cta.text}</span>
            </span>
            <span className="continue-go">
              {cta.label} <Icon name="next" />
            </span>
          </Link>
          <p className="hero-alt">
            Already know your madhhab? <Link to="/guide">Go straight to the prayer guide</Link>
          </p>
        </div>
      </div>

      <section className="home-path" aria-labelledby="path-h">
        <h2 id="path-h">Your path</h2>
        <JourneyList />
        <p className="shared-plain">
          The four madhhabs share the same foundations of salah. Their differences are mainly in particular movements, recitations and classifications of rulings.
        </p>
      </section>
    </div>
  );
}
