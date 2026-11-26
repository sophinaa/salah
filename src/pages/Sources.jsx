import { MADHHABS } from '../data/madhhabs.js';
import { SOURCES, LOCATOR_PENDING } from '../data/sources.js';
import { Icon } from '../components/Icon.jsx';
import { PageHead, ReviewBadge } from '../components/common.jsx';
import { useTitle } from '../hooks.js';

const GROUPS = [...MADHHABS.map((m) => ({ id: m.id, label: `${m.name} school` })), { id: 'shared', label: 'Qur’an and hadith' }];

export default function Sources() {
  useTitle('Sources');
  return (
    <div className="container narrow">
      <PageHead title="Sources" lede="The rulings in this guide are drawn from recognised classical manuals of each school. Every entry in the guide records which of these it relies on." />
      <div className="callout">
        <Icon name="info" />
        <div>
          <p><strong>How sources are cited.</strong> Each step names the manuals it relies on. Exact chapter and page references will be added by the reviewing teacher for each school, using a specific edition, rather than being guessed.</p>
          <p>Until then, every item is marked <em>“{LOCATOR_PENDING}”</em>.</p>
        </div>
      </div>
      {GROUPS.map((g) => (
        <section key={g.id} className="section" aria-labelledby={`src-${g.id}`}>
          <h2 id={`src-${g.id}`}>{g.label}</h2>
          <ul className="source-cards">
            {Object.entries(SOURCES).filter(([, s]) => s.school === g.id).map(([id, s]) => (
              <li key={id} className="card">
                <h3 className="h4">{s.title}</h3>
                {s.author && <p className="muted">{s.author}</p>}
                <p>{s.note}</p>
                <p className="fine">{s.kind}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <section className="section" aria-labelledby="inst-h">
        <h2 id="inst-h">Contemporary institutions</h2>
        <p>Dependable contemporary scholarly institutions representing each school will be listed here once the reviewing teachers have been confirmed. <ReviewBadge /></p>
      </section>
    </div>
  );
}
