import { Link, useSearchParams } from 'react-router';
import { RECITATIONS, RECITATION_GROUPS } from '../data/recitations.js';
import { Icon } from '../components/Icon.jsx';
import { PageHead, RecitationCard, ReviewNote, NextStep } from '../components/common.jsx';
import { Toggle } from '../components/Dialogs.jsx';
import { usePrefs } from '../state/prefs.jsx';
import { useTitle } from '../hooks.js';

const idsIn = (g) => Object.keys(RECITATIONS).filter((id) => RECITATIONS[id].group === g);
const groupHref = (g) => `/recitations?group=${encodeURIComponent(g)}`;

function ReadingBar() {
  const { prefs, update } = usePrefs();
  const size = (d) => update((s) => ({ arabicSize: Math.min(4, Math.max(0, s.arabicSize + d)) }));
  return (
    <div className="reading-bar" role="group" aria-label="Reading options">
      <div className="size-control">
        <span>Arabic size</span>
        <button type="button" className="icon-btn" aria-label="Smaller Arabic text" disabled={prefs.arabicSize <= 0} onClick={() => size(-1)}>
          A−
        </button>
        <span className="size-val" aria-live="polite">
          {prefs.arabicSize + 1} / 5
        </span>
        <button type="button" className="icon-btn" aria-label="Larger Arabic text" disabled={prefs.arabicSize >= 4} onClick={() => size(1)}>
          A+
        </button>
      </div>
      <Toggle name="showTransliteration" label="Transliteration" />
      <Toggle name="showTranslation" label="English meaning" />
    </div>
  );
}

/** Overview: one short list of groups, so learners pick one thing to focus on. */
function Overview() {
  const { prefs } = usePrefs();
  return (
    <div className="container narrow-wide">
      <PageHead title="Learn the recitations" lede="Choose one group to focus on. Each recitation has Arabic, transliteration and meaning, and a memorise mode to test yourself." />
      <ul className="group-list">
        {RECITATION_GROUPS.map((g, i) => {
          const ids = idsIn(g);
          const learned = ids.filter((id) => prefs.recitationStatus[id] === 'learned').length;
          return (
            <li key={g}>
              <Link to={groupHref(g)}>
                <span className="group-no" aria-hidden="true">
                  {i + 1}
                </span>
                <span className="group-body">
                  <span className="group-title">{g}</span>
                  <span className="group-meta">
                    {ids.length} recitation{ids.length === 1 ? '' : 's'}
                    {learned > 0 && ` · ${learned} learned`}
                  </span>
                </span>
                {learned === ids.length && learned > 0 ? (
                  <span className="learned-tag">
                    <Icon name="check" /> Learned
                  </span>
                ) : (
                  <Icon name="next" />
                )}
              </Link>
            </li>
          );
        })}
      </ul>
      <p className="fine">
        Slow audio will be added once recordings by a qualified reciter have been checked. All text is awaiting scholarly review.
      </p>
    </div>
  );
}

export default function Recitations() {
  const [params] = useSearchParams();
  const group = params.get('group');
  const gi = RECITATION_GROUPS.indexOf(group);
  useTitle(gi >= 0 ? `Recitations: ${group}` : 'Learn the Recitations');
  if (gi < 0) return <Overview />;

  const prevG = RECITATION_GROUPS[gi - 1];
  const nextG = RECITATION_GROUPS[gi + 1];
  return (
    <div className="container narrow-wide">
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link to="/recitations">All recitations</Link>
      </nav>
      <PageHead eyebrow={`Group ${gi + 1} of ${RECITATION_GROUPS.length}`} title={group} />
      <ReviewNote statuses={idsIn(group).map((id) => RECITATIONS[id].reviewStatus)} />
      <ReadingBar />
      <div className="rec-stack">
        {idsIn(group).map((id) => (
          <div key={id} id={`r-${id}`}>
            <RecitationCard id={id} headingLevel={2} compact />
          </div>
        ))}
      </div>
      <nav className="topic-nav" aria-label="Recitation groups">
        {prevG ? (
          <Link className="btn btn-secondary" to={groupHref(prevG)}>
            <Icon name="prev" /> {prevG}
          </Link>
        ) : (
          <span />
        )}
        {nextG ? (
          <Link className="btn btn-primary" to={groupHref(nextG)}>
            Next: {nextG} <Icon name="next" />
          </Link>
        ) : (
          <span />
        )}
      </nav>
      {!nextG && <NextStep to="/practise" title="Test yourself" text="Short exercises to check what you have learned." />}
    </div>
  );
}
