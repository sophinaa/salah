import { Link, useNavigate, useParams } from 'react-router';
import { MADHHABS, MADHHAB_BY_ID, SHARED_REMINDER } from '../data/madhhabs.js';
import { Icon } from '../components/Icon.jsx';
import { PageHead, ReviewBadge, SourceList } from '../components/common.jsx';
import { usePrefs } from '../state/prefs.jsx';
import { useTitle } from '../hooks.js';

function Detail({ m }) {
  const { prefs, chooseMadhhab } = usePrefs();
  const navigate = useNavigate();
  const selected = prefs.madhhab === m.id;
  return (
    <article className="panel madhhab-detail" id={`detail-${m.id}`} aria-labelledby="detail-h">
      <header className="panel-head">
        <div>
          <p className="eyebrow">An introduction</p>
          <h2 id="detail-h" tabIndex={-1}>
            The {m.name} school{' '}
            <span className="h-ar" lang="ar" dir="rtl">
              {m.arabic}
            </span>
          </h2>
        </div>
        <ReviewBadge status={m.reviewStatus} />
      </header>
      <dl className="facts">
        <div>
          <dt>The imam</dt>
          <dd>
            <strong>{m.imam.name}</strong>{' '}
            <span className="muted">
              ({m.imam.dates}, {m.imam.place})
            </span>
            <p>{m.imam.about}</p>
          </dd>
        </div>
        <div>
          <dt>Where it is commonly followed</dt>
          <dd>
            <p>{m.regions}</p>
          </dd>
        </div>
        <div>
          <dt>General approach</dt>
          <dd>
            <p>{m.approach}</p>
          </dd>
        </div>
      </dl>
      <p className="reminder">
        <Icon name="info" /> {SHARED_REMINDER}
      </p>
      <SourceList ids={m.sources} heading="Further reading" />
      <div className="panel-actions">
        {selected ? (
          <Link className="btn btn-primary" to="/guide">
            Continue the {m.name} prayer guide <Icon name="next" />
          </Link>
        ) : (
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              chooseMadhhab(m.id);
              navigate('/guide');
            }}
          >
            Use the {m.name} prayer guide
          </button>
        )}
        <Link className="btn btn-ghost" to="/compare">
          Compare the four schools
        </Link>
      </div>
    </article>
  );
}

export default function Madhhabs() {
  const { id } = useParams();
  const current = MADHHAB_BY_ID[id];
  useTitle(current ? `The ${current.name} school` : 'The Four Madhhabs');
  return (
    <div className="container">
      <PageHead
        title="The four madhhabs"
        lede="A madhhab is a school of Islamic law: a body of scholarship that sets out how to understand and practise the Qur’an and Sunnah. Select a school to read a short introduction."
      />
      <ul className="card-grid four select-cards" role="list">
        {MADHHABS.map((m) => (
          <li key={m.id} style={{ listStyle: 'none' }}>
            <Link
              className={`card madhhab-card selectable${current?.id === m.id ? ' is-selected' : ''}`}
              to={`/madhhabs/${m.id}`}
              aria-current={current?.id === m.id ? 'true' : undefined}
              aria-controls={current?.id === m.id ? `detail-${m.id}` : undefined}
            >
              <span className="card-ar" lang="ar" dir="rtl" aria-hidden="true">
                {m.arabic}
              </span>
              <h2 className="h3">{m.name}</h2>
              <p>{m.summary}</p>
            </Link>
          </li>
        ))}
      </ul>
      {current ? (
        <Detail m={current} />
      ) : (
        <p className="hint">
          <Icon name="info" /> Choose one of the four cards above to read about it.
        </p>
      )}
      <section className="section soft-panel" aria-labelledby="share-h">
        <h2 id="share-h">What the schools share</h2>
        <p>
          All four schools agree on the obligation of the five daily prayers, their times and number of rak‘ahs, purification, facing the qiblah, the opening takbir, standing, recitation, bowing, prostration and the closing sitting. Their differences are in particular details — such as where the hands are placed or whether something is said aloud — and in how certain acts are classified.
        </p>
        <p>{SHARED_REMINDER}</p>
      </section>
    </div>
  );
}
