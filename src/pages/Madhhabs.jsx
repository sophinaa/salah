import { Link, useNavigate, useParams } from 'react-router';
import { MADHHABS, MADHHAB_BY_ID, SHARED_REMINDER } from '../data/madhhabs.js';
import { IMAMS, IMAMS_MESSAGE, IMAMS_STATUS, BOOK_CONTEXT } from '../data/imams.js';
import { SOURCES } from '../data/sources.js';
import { Icon } from '../components/Icon.jsx';
import { PageHead, NextStep, StatusBadges, BookItem, bookRefText } from '../components/common.jsx';
import { usePrefs } from '../state/prefs.jsx';
import { useMarkSeen, useTitle } from '../hooks.js';

const BOOK = SOURCES['abu-zahra'];

/** Life and legal method of the school's Imam, from Abu Zahra's The Four Imams. */
function ImamProfile({ id }) {
  const im = IMAMS[id];
  if (!im) return null;
  return (
    <section className="imam-profile" aria-labelledby="imam-h">
      <div className="sub-head">
        <h3 id="imam-h">{im.name}</h3>
        <StatusBadges sourceStatus={IMAMS_STATUS.sourceStatus} reviewStatus={IMAMS_STATUS.reviewStatus} />
      </div>
      <p className="muted">
        {im.dates} · {im.place}
        <span className="fine"> (dates: {bookRefText(im.datesRef)})</span>
      </p>
      <p className="fine book-key">
        <strong>How to read this:</strong> <span className="book-kind">From the book</span> marks Abu Zahra’s exact words, in Aisha Bewley’s translation.{' '}
        <span className="book-kind is-summary">Our summary</span> marks our own plain-English summary of that section. Page numbers show where each section begins in the book.
      </p>

      <h4 className="eyebrow">His life</h4>
      {im.life.map((sec, i) => (
        <details className="disclosure book-section" key={sec.heading} open={i === 0}>
          <summary>
            {sec.heading}
            <Icon name="chevron" />
          </summary>
          <ul className="book-list">
            {sec.items.map((it) => (
              <BookItem key={it.text} item={it} />
            ))}
          </ul>
        </details>
      ))}

      <h4 className="eyebrow">How he derived rulings</h4>
      <ul className="book-list">
        <BookItem item={im.method.intro} />
        {im.method.items.map((it) => (
          <BookItem key={it.text} item={it} />
        ))}
      </ul>

      <p className="fine book-source">
        <span className="label">Source:</span> {BOOK.author}, <cite>{BOOK.title}</cite>, translated by {BOOK.translator}, edited by {BOOK.editors} ({BOOK.edition}). Checked {IMAMS_STATUS.checkedOn}. This book is used only for the Imams’ lives and methods, not for prayer rulings.
      </p>
    </section>
  );
}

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
      </header>
      <ImamProfile id={m.id} />
      <section className="section-tight" aria-labelledby="regions-h">
        <div className="sub-head">
          <h3 id="regions-h">Where it is commonly followed</h3>
          <StatusBadges sourceStatus="awaiting-source" reviewStatus={m.reviewStatus} />
        </div>
        <p>{m.regions}</p>
        <p className="fine">General information of our own. It is not taken from Abu Zahra’s book and has not yet been checked against a source.</p>
      </section>
      <p className="reminder">
        <Icon name="info" /> {SHARED_REMINDER}
      </p>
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
      <section className="imams-intro" aria-label="From The Four Imams">
        <ul className="book-list">
          {BOOK_CONTEXT.map((it) => (
            <BookItem key={it.text} item={it} />
          ))}
        </ul>
        <p className="imams-message">
          <span className="book-kind is-summary">Our summary</span> {IMAMS_MESSAGE}
        </p>
      </section>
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
