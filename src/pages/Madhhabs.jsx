import { Link, useNavigate, useParams } from 'react-router';
import { MADHHABS, MADHHAB_BY_ID, SHARED_REMINDER } from '../data/madhhabs.js';
import { Icon } from '../components/Icon.jsx';
import { PageHead, ReviewNote, SourceList, NextStep } from '../components/common.jsx';
import { usePrefs } from '../state/prefs.jsx';
import { useMarkSeen, useTitle } from '../hooks.js';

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
        <ReviewNote statuses={[m.reviewStatus]} />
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
  useMarkSeen('madhhabs');
  return (
    <div className="container">
      <PageHead
        title="The four madhhabs"
        lede="A madhhab is a school of Islamic law: a body of scholarship that sets out how to understand and practise the Qur’an and Sunnah."
      />
      <p className="shared-line">
        <Icon name="info" /> All four agree on the essentials of prayer — its times, rak‘ahs, purification, the qiblah, standing, recitation, bowing, prostration and sitting. They differ in particular details. Choose a school to read about it.
      </p>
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
          Select a card to read a short introduction.
        </p>
      )}
      <NextStep to="/compare" title="See where their prayer differs" text="Walk through eight topics, one at a time." />
    </div>
  );
}
