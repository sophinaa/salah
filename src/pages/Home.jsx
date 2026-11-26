import { Link } from 'react-router';
import { MADHHABS } from '../data/madhhabs.js';
import { Icon, StarMark } from '../components/Icon.jsx';
import { MovementLoop } from '../components/MovementLoop.jsx';
import { Disclaimer } from '../components/common.jsx';
import { useTitle } from '../hooks.js';

const HOW = [
  { title: 'Understand', text: 'Learn what the four schools share, and why their practice differs in some details.', to: '/madhhabs', link: 'The four madhhabs' },
  { title: 'Compare', text: 'See side by side how each school approaches particular parts of the prayer.', to: '/compare', link: 'Compare prayer' },
  {
    title: 'Practise one school',
    text: 'Choose a single school — ideally the one your teacher or community follows — and learn the prayer step by step.',
    to: '/choose',
    link: 'Choose a guide',
  },
];

export default function Home() {
  useTitle(null);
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

      <section className="section">
        <div className="shared-note">
          <StarMark className="note-star" />
          <p>
            The four madhhabs share the same foundations of salah. Their differences are mainly in particular movements, recitations and classifications of rulings.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="meet-h">
        <div className="section-head">
          <h2 id="meet-h">Meet the four madhhabs</h2>
          <p>Four long-established schools of Sunni Islam, each named after the imam whose teaching and method it carries forward.</p>
        </div>
        <div className="card-grid four">
          {MADHHABS.map((m) => (
            <Link key={m.id} className="card madhhab-card" to={`/madhhabs/${m.id}`}>
              <span className="card-ar" lang="ar" dir="rtl" aria-hidden="true">
                {m.arabic}
              </span>
              <h3>{m.name}</h3>
              <p>{m.summary}</p>
              <span className="card-link">
                Read the introduction <Icon name="next" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="how-h">
        <div className="section-head">
          <h2 id="how-h">How this guide works</h2>
        </div>
        <ol className="how-steps">
          {HOW.map((h, i) => (
            <li key={h.title}>
              <span className="how-num" aria-hidden="true">
                {i + 1}
              </span>
              <div>
                <h3>{h.title}</h3>
                <p>{h.text}</p>
                <Link to={h.to}>{h.link}</Link>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="section">
        <Disclaimer />
      </section>
    </>
  );
}
