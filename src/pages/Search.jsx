import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router';
import { MADHHABS } from '../data/madhhabs.js';
import { IMAMS } from '../data/imams.js';
import { COMPARISON_TOPICS } from '../data/comparison.js';
import { FAQ } from '../data/faq.js';
import { VISIBLE_RECITATIONS } from '../data/recitations.js';
import { buildSteps } from '../guide/builder.js';
import { Icon } from '../components/Icon.jsx';
import { PageHead, madhhabName } from '../components/common.jsx';
import { usePrefs } from '../state/prefs.jsx';
import { useTitle } from '../hooks.js';

const norm = (s) => s.toLowerCase().normalize('NFKD').replace(/[̀-ͯ‘’']/g, '');

function buildIndex(selected) {
  const items = [];
  MADHHABS.forEach((m) =>
    items.push({ type: 'Madhhab', title: `The ${m.name} school`, text: [m.summary, IMAMS[m.id]?.name, IMAMS[m.id]?.place, ...(IMAMS[m.id]?.life ?? []).flatMap((x) => [x.heading, ...x.items.map((i) => i.text)]), ...(IMAMS[m.id]?.method.items ?? []).map((i) => i.text), m.regions].join(' '), to: `/madhhabs/${m.id}` })
  );
  COMPARISON_TOPICS.forEach((t) =>
    items.push({ type: 'Comparison', title: t.title, text: [t.intro, ...Object.values(t.practices)].filter(Boolean).join(' '), to: `/compare?topic=${t.id}` })
  );
  FAQ.forEach((f) => items.push({ type: 'FAQ', title: f.q, text: f.a.join(' '), to: `/faq?q=${f.id}` }));
  Object.values(VISIBLE_RECITATIONS).forEach((r) =>
    items.push({
      type: 'Recitation',
      title: r.title,
      text: [r.note, ...(r.lines || []).flatMap((l) => [l.tr, l.en, l.ar])].filter(Boolean).join(' '),
      to: `/recitations?group=${encodeURIComponent(r.group)}`,
    })
  );
  // Guide steps come only from the selected school, so results never mix rulings.
  if (selected) {
    const seen = new Set();
    ['practice', 'fajr', 'dhuhr'].forEach((pid) =>
      buildSteps(selected, pid).forEach((s, i) => {
        if (seen.has(s.key)) return;
        seen.add(s.key);
        items.push({ type: `Guide step · ${madhhabName(selected)}`, title: s.title, text: [...s.movement, s.differently, ...(s.notes || [])].join(' '), to: `/guide/${pid}/${i + 1}` });
      })
    );
  }
  return items.map((it) => ({ ...it, nTitle: norm(it.title), nText: norm(it.text) }));
}

export default function Search() {
  const [params, setParams] = useSearchParams();
  const { prefs } = usePrefs();
  const q = params.get('q') || '';
  useTitle('Search');
  const index = useMemo(() => buildIndex(prefs.madhhab), [prefs.madhhab]);

  const results = useMemo(() => {
    const terms = norm(q).split(/\s+/).filter(Boolean);
    if (!terms.length) return null;
    return index
      .map((it) => {
        let score = 0;
        for (const t of terms) {
          if (it.nTitle.includes(t)) score += 3;
          else if (it.nText.includes(t)) score += 1;
          else return null;
        }
        return { ...it, score };
      })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score)
      .slice(0, 40);
  }, [q, index]);

  return (
    <div className="container narrow">
      <PageHead title="Search" />
      <form className="search-form" role="search" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="search-input" className="sr-only">Search the guide</label>
        <Icon name="search" />
        <input
          id="search-input"
          type="search"
          value={q}
          placeholder="Search topics, steps and recitations"
          autoComplete="off"
          onChange={(e) => setParams(e.target.value ? { q: e.target.value } : {}, { replace: true })}
        />
      </form>
      <div aria-live="polite">
        {results === null && <p className="hint">Try “ameen”, “tashahhud”, “qunut” or “hands”.</p>}
        {results?.length === 0 && <p className="hint">No results for “{q}”.</p>}
        {results?.length > 0 && (
          <>
            <p className="muted" role="status">{results.length} result{results.length === 1 ? '' : 's'}</p>
            <ul className="results">
              {results.map((x) => (
                <li key={x.type + x.to + x.title}>
                  <Link to={x.to}>
                    <span className="eyebrow">{x.type}</span>
                    <strong>{x.title}</strong>
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
      {!prefs.madhhab && <p className="fine">Choose a madhhab to include prayer-guide steps in your search results.</p>}
    </div>
  );
}
