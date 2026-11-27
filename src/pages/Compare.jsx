import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router';
import { MADHHABS } from '../data/madhhabs.js';
import { COMPARISON_TOPICS, COMPARISON_CATEGORIES, COMPARISON_NOTE } from '../data/comparison.js';
import { Icon } from '../components/Icon.jsx';
import { Figure, SittingDiagram } from '../components/Figure.jsx';
import { PageHead, ReviewNote, SourceList, MadhhabChooser } from '../components/common.jsx';
import { usePrefs } from '../state/prefs.jsx';
import { useMarkSeen, useTitle } from '../hooks.js';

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
                {which}: <strong>{pose}</strong>
              </figcaption>
            </figure>
          ))}
        </div>
      </>
    );
  } else if (text === null) {
    body = <p className="muted">{topic.withheldMessage}</p>;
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
  useMarkSeen('compare');

  const cat = params.get('cat') || 'all';
  const topics = cat === 'all' ? COMPARISON_TOPICS : COMPARISON_TOPICS.filter((t) => t.category === cat);
  const idx = Math.max(0, topics.findIndex((t) => t.id === params.get('topic')));
  const topic = topics[idx] || COMPARISON_TOPICS[0];
  const prevT = topics[idx - 1];
  const nextT = topics[idx + 1];
  const cols = MADHHABS.filter((m) => visible.has(m.id));
  const filtered = cat !== 'all' || cols.length < MADHHABS.length;
  useTitle(`Compare: ${topic.title}`);

  const toggleCol = (id) =>
    setVisible((v) => {
      const n = new Set(v);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });

  return (
    <div className="container narrow-wide">
      <PageHead title="Compare prayer differences" lede="One topic at a time. The schools agree on the essentials — these are the details where their practice differs." />

      <ReviewNote statuses={COMPARISON_TOPICS.map((t) => t.reviewStatus)} />
      <div className="topic-bar">
        <label className="topic-select">
          <span className="topic-count">
            Topic {idx + 1} of {topics.length}
          </span>
          <select value={topic.id} onChange={(e) => navigate(topicHref(cat, e.target.value))} aria-label="Jump to a topic">
            {topics.map((t, i) => (
              <option key={t.id} value={t.id}>
                {i + 1}. {t.title}
              </option>
            ))}
          </select>
        </label>
        <details className="filter-toggle" open={filtered || undefined}>
          <summary>
            Filter{filtered ? ' (on)' : ''} <Icon name="chevron" />
          </summary>
          <div className="filters" role="group" aria-label="Comparison filters">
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
        </details>
      </div>

      <section className="panel cmp-panel" aria-labelledby="cmp-h">
        <header className="panel-head">
          <h2 id="cmp-h" tabIndex={-1}>
            {topic.title}
          </h2>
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
        <p className="cmp-note">
          <Icon name="info" /> {COMPARISON_NOTE}
        </p>
        <SourceList ids={topic.sources} />

        <nav className="topic-nav" aria-label="Topics">
          {prevT ? (
            <Link className="btn btn-secondary" to={topicHref(cat, prevT.id)}>
              <Icon name="prev" /> Previous topic
            </Link>
          ) : (
            <span />
          )}
          {nextT ? (
            <Link className="btn btn-primary" to={topicHref(cat, nextT.id)}>
              Next: {nextT.title} <Icon name="next" />
            </Link>
          ) : (
            <a
              className="btn btn-primary"
              href="#choose-h"
              onClick={(e) => {
                e.preventDefault();
                const h = document.getElementById('choose-h');
                h?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                h?.focus({ preventScroll: true });
              }}
            >
              Choose your prayer guide <Icon name="next" />
            </a>
          )}
        </nav>
      </section>

      <section className="section choose-section" aria-labelledby="choose-h">
        <h2 id="choose-h" tabIndex={-1}>
          Which prayer guide would you like to follow?
        </h2>
        <p>Choose one school and practise it consistently. People commonly follow the school taught by their family, local mosque or a trusted teacher.</p>
        <MadhhabChooser labelledBy="choose-h" />
      </section>
    </div>
  );
}
