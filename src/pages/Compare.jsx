import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router';
import { MADHHABS } from '../data/madhhabs.js';
import { COMPARISON_TOPICS, COMPARISON_CATEGORIES, COMPARISON_NOTE } from '../data/comparison.js';
import { Icon } from '../components/Icon.jsx';
import { Figure, SittingDiagram } from '../components/Figure.jsx';
import { PageHead, ReviewBadge, SourceList, MadhhabChooser } from '../components/common.jsx';
import { usePrefs } from '../state/prefs.jsx';
import { useTitle } from '../hooks.js';

const topicHref = (cat, id) => `/compare?${cat !== 'all' ? `cat=${cat}&` : ''}topic=${id}`;

function Cell({ topic, m, mine }) {
  const text = topic.practices[m.id];
  let body;
  if (topic.id === 'sitting') {
    const d = topic.sittingDiagram[m.id];
    body = (
      <>
        <p>{text}</p>
        <div className="sit-pair">
          {[['First', d.first], ['Final', d.final]].map(([which, pose]) => (
            <figure key={which}>
              <Figure pose={pose} size="xs" />
              <figcaption>
                {which} tashahhud: <strong>{pose}</strong>
              </figcaption>
            </figure>
          ))}
        </div>
      </>
    );
  } else if (text === null) {
    body = (
      <p className="withheld-inline">
        <ReviewBadge />
        <span>{topic.withheldMessage}</span>
      </p>
    );
  } else {
    body = (
      <>
        {topic.poses?.[m.id] && (
          <div className="cell-fig">
            <Figure pose={topic.poses[m.id]} size="xs" />
          </div>
        )}
        <p>{text}</p>
      </>
    );
  }
  return (
    <div className={`cmp-cell${mine ? ' is-mine' : ''}`} role="cell">
      <h3 className="cmp-school">
        {m.name}
        {mine && <span className="mine-tag">Your guide</span>}
      </h3>
      {body}
    </div>
  );
}

export default function Compare() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { prefs } = usePrefs();
  const [visible, setVisible] = useState(() => new Set(MADHHABS.map((m) => m.id)));

  const cat = params.get('cat') || 'all';
  const topics = cat === 'all' ? COMPARISON_TOPICS : COMPARISON_TOPICS.filter((t) => t.category === cat);
  const topic = topics.find((t) => t.id === params.get('topic')) || topics[0] || COMPARISON_TOPICS[0];
  const cols = MADHHABS.filter((m) => visible.has(m.id));
  useTitle(`Compare: ${topic.title}`);

  const toggleCol = (id) =>
    setVisible((v) => {
      const n = new Set(v);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });

  return (
    <div className="container">
      <PageHead title="Compare prayer differences" lede="Choose a topic to see how it is practised in each of the four schools." />

      <div className="filters" role="search" aria-label="Comparison filters">
        <fieldset className="filter-group">
          <legend>Category</legend>
          <div className="pills">
            {[{ id: 'all', label: 'All topics' }, ...COMPARISON_CATEGORIES].map((c) => (
              <Link key={c.id} className="pill" to={`/compare?cat=${c.id}`} aria-current={c.id === cat}>
                {c.label}
              </Link>
            ))}
          </div>
        </fieldset>
        <fieldset className="filter-group">
          <legend>Show schools</legend>
          <div className="pills">
            {MADHHABS.map((m) => (
              <label key={m.id} className="pill pill-check">
                <input type="checkbox" checked={visible.has(m.id)} onChange={() => toggleCol(m.id)} /> {m.name}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="cmp-layout">
        <nav className="topic-list" aria-label="Comparison topics">
          <ol>
            {topics.map((t) => (
              <li key={t.id}>
                <Link to={topicHref(cat, t.id)} aria-current={t.id === topic.id ? 'true' : undefined}>
                  {t.title}
                </Link>
              </li>
            ))}
          </ol>
          <label className="topic-select">
            <span className="sr-only">Topic</span>
            <select value={topic.id} onChange={(e) => navigate(topicHref(cat, e.target.value))}>
              {topics.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.title}
                </option>
              ))}
            </select>
          </label>
        </nav>

        <section className="panel cmp-panel" aria-labelledby="cmp-h">
          <header className="panel-head">
            <h2 id="cmp-h" tabIndex={-1}>
              {topic.title}
            </h2>
            <ReviewBadge status={topic.reviewStatus} />
          </header>
          {topic.intro && <p className="lede-sm">{topic.intro}</p>}
          {topic.id === 'sitting' && (
            <div className="diagram-pair">
              {['iftirash', 'tawarruk'].map((k) => (
                <figure key={k}>
                  <SittingDiagram kind={k} />
                  <figcaption>
                    <strong>{k[0].toUpperCase() + k.slice(1)}</strong> — seen from above
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
          {cols.length ? (
            <div className={`cmp-table cols-${cols.length}`} role="table" aria-label={`${topic.title} in each school`}>
              <div role="row" className="cmp-row">
                {cols.map((m) => (
                  <Cell key={m.id} topic={topic} m={m} mine={prefs.madhhab === m.id} />
                ))}
              </div>
            </div>
          ) : (
            <p className="hint">Select at least one school to compare.</p>
          )}
          {topic.footnote && <p className="fine">{topic.footnote}</p>}
          <SourceList ids={topic.sources} />
        </section>
      </div>

      <p className="cmp-note">
        <Icon name="info" /> {COMPARISON_NOTE}
      </p>

      <section className="section choose-section" aria-labelledby="choose-h">
        <h2 id="choose-h">Which prayer guide would you like to follow?</h2>
        <p>Choose one school and practise it consistently. People commonly follow the school taught by their family, local mosque or a trusted teacher.</p>
        <MadhhabChooser labelledBy="choose-h" />
      </section>
    </div>
  );
}
