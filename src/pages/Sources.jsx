import { MADHHABS } from '../data/madhhabs.js';
import { SOURCES } from '../data/sources.js';
import { Icon } from '../components/Icon.jsx';
import { PageHead, ReviewBadge, SourceBadge } from '../components/common.jsx';
import { useTitle } from '../hooks.js';

const GROUPS = [...MADHHABS.map((m) => ({ id: m.id, label: `${m.name} school` })), { id: 'shared', label: 'Qur’an and hadith' }];
const BOOK = SOURCES['abu-zahra'];

export default function Sources() {
  useTitle('Sources');
  return (
    <div className="container narrow">
      <PageHead title="Sources" lede="Which books this guide has actually been checked against, and which are still waiting." />

      <section className="section" aria-labelledby="labels-h">
        <h2 id="labels-h">Two separate checks</h2>
        <ul className="label-key">
          <li>
            <SourceBadge status="awaiting-source" />
            <p>The content has not yet been compared with a specific book. No book is listed as its source until that has been done.</p>
          </li>
          <li>
            <SourceBadge status="source-checked" />
            <p>The content was compared with the book named, and the reference points to the right part of it.</p>
          </li>
          <li>
            <ReviewBadge status="awaiting-review" />
            <p>A qualified teacher has not yet approved it. This is a separate step: a passage can match its source and still be waiting for review.</p>
          </li>
        </ul>
      </section>

      <section className="section" aria-labelledby="checked-h">
        <h2 id="checked-h">Checked against</h2>
        <article className="card source-card-main">
          <h3 className="h4">{BOOK.title}</h3>
          <p className="muted">{BOOK.author}</p>
          <dl className="facts compact">
            <div>
              <dt>Translator</dt>
              <dd>{BOOK.translator}</dd>
            </div>
            <div>
              <dt>Editors</dt>
              <dd>{BOOK.editors}</dd>
            </div>
            <div>
              <dt>Edition</dt>
              <dd>{BOOK.edition}</dd>
            </div>
            <div>
              <dt>Used for</dt>
              <dd>{BOOK.usedFor}</dd>
            </div>
            <div>
              <dt>Not used for</dt>
              <dd>{BOOK.notUsedFor}</dd>
            </div>
            <div>
              <dt>References</dt>
              <dd>{BOOK.locatorNote}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>
                <SourceBadge status="source-checked" /> <ReviewBadge status="awaiting-review" />{' '}
                <span className="fine">Checked {BOOK.checkedOn}</span>
              </dd>
            </div>
          </dl>
        </article>
      </section>

      <section className="section" aria-labelledby="pending-h">
        <h2 id="pending-h">Manuals awaiting verification</h2>
        <div className="callout">
          <Icon name="info" />
          <div>
            <p>
              <strong>The prayer rulings have not yet been checked against any of these.</strong> They are recognised manuals of each school, and the guide’s rulings will be checked against them once copies are provided. Until a ruling has been checked, it is marked “Awaiting source verification” and no book is named as its source.
            </p>
          </div>
        </div>
        {GROUPS.map((g) => (
          <div key={g.id} className="section-tight">
            <h3 id={`src-${g.id}`}>{g.label}</h3>
            <ul className="source-cards">
              {Object.entries(SOURCES)
                .filter(([, s]) => s.school === g.id && s.use === 'planned')
                .map(([id, s]) => (
                  <li key={id} className="card">
                    <h4 className="h4">{s.title}</h4>
                    {s.author && <p className="muted">{s.author}</p>}
                    <p>{s.note}</p>
                    <p className="fine">
                      {s.kind} · <SourceBadge status="awaiting-source" />
                    </p>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="section" aria-labelledby="inst-h">
        <h2 id="inst-h">Contemporary institutions</h2>
        <p>
          Dependable contemporary scholarly institutions representing each school will be listed here once the reviewing teachers have been confirmed. <ReviewBadge />
        </p>
      </section>
    </div>
  );
}
