import { Link, useSearchParams } from 'react-router';
import { RECITATIONS, RECITATION_GROUPS } from '../data/recitations.js';
import { Icon } from '../components/Icon.jsx';
import { PageHead, RecitationCard, ReviewBadge } from '../components/common.jsx';
import { Toggle } from '../components/Dialogs.jsx';
import { usePrefs } from '../state/prefs.jsx';
import { useTitle } from '../hooks.js';

const slug = (g) => `g-${g.replace(/\W+/g, '-')}`;

export default function Recitations() {
  const [params] = useSearchParams();
  const { prefs, update } = usePrefs();
  const group = params.get('group');
  const groups = group && RECITATION_GROUPS.includes(group) ? [group] : RECITATION_GROUPS;
  useTitle('Learn the Recitations');
  const size = (d) => update((s) => ({ arabicSize: Math.min(4, Math.max(0, s.arabicSize + d)) }));

  return (
    <div className="container">
      <PageHead title="Learn the recitations" lede="Each recitation is shown in Arabic with a transliteration and plain-English meaning. Take them one at a time." />
      <div className="reading-bar" role="group" aria-label="Reading options">
        <div className="size-control">
          <span>Arabic size</span>
          <button type="button" className="icon-btn" aria-label="Smaller Arabic text" disabled={prefs.arabicSize <= 0} onClick={() => size(-1)}>A−</button>
          <span className="size-val" aria-live="polite">{prefs.arabicSize + 1} / 5</span>
          <button type="button" className="icon-btn" aria-label="Larger Arabic text" disabled={prefs.arabicSize >= 4} onClick={() => size(1)}>A+</button>
        </div>
        <Toggle name="showTransliteration" label="Transliteration" />
        <Toggle name="showTranslation" label="English meaning" />
      </div>
      <nav className="pills group-pills" aria-label="Recitation groups">
        <Link className="pill" to="/recitations" aria-current={!group}>All</Link>
        {RECITATION_GROUPS.map((g) => (
          <Link key={g} className="pill" to={`/recitations?group=${encodeURIComponent(g)}`} aria-current={g === group}>{g}</Link>
        ))}
      </nav>
      <p className="callout">
        <Icon name="info" />
        <span>Slow audio will be added once recordings have been made by a qualified reciter and checked. Synthesised voices are deliberately not used for the Qur’an or adhkar.</span>
      </p>
      {groups.map((g) => (
        <section key={g} className="section rec-group" aria-labelledby={slug(g)}>
          <h2 id={slug(g)}>{g}</h2>
          <div className="rec-grid">
            {Object.keys(RECITATIONS).filter((id) => RECITATIONS[id].group === g).map((id) => (
              <div key={id} id={`r-${id}`}>
                <RecitationCard id={id} headingLevel={3} />
                <ReviewBadge status={RECITATIONS[id].reviewStatus} />
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
