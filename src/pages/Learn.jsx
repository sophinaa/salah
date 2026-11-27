import { Link } from 'react-router';
import { Icon } from '../components/Icon.jsx';
import { Figure } from '../components/Figure.jsx';
import { PageHead } from '../components/common.jsx';
import { MADHHABS } from '../data/madhhabs.js';
import { COMPARISON_TOPICS } from '../data/comparison.js';
import { FAQ } from '../data/faq.js';
import { usePrefs } from '../state/prefs.jsx';
import { useTitle } from '../hooks.js';

/** The Learn tab: background reading, in the order it is best read. */
export default function Learn() {
  const { prefs } = usePrefs();
  useTitle('Learn');
  const items = [
    {
      to: '/madhhabs',
      title: 'The four madhhabs',
      text: 'Who the four imams were, where each school is followed, and what they share.',
      meta: MADHHABS.map((m) => m.name).join(' · '),
      pose: 'standing',
      done: prefs.seen.madhhabs,
    },
    {
      to: '/compare',
      title: 'Compare the prayer',
      text: 'See how each school approaches particular details, one topic at a time.',
      meta: `${COMPARISON_TOPICS.length} topics`,
      pose: 'folded-mid',
      done: prefs.seen.compare,
    },
    {
      to: '/faq',
      title: 'Common questions',
      text: 'Is one school more correct? Can I pray behind an imam from another school?',
      meta: `${FAQ.length} questions`,
      pose: 'iftirash',
    },
  ];
  return (
    <div className="container narrow-wide">
      <PageHead title="Learn" lede="Background to help the prayer make sense. Read in order, or dip in." />
      <ul className="tile-list">
        {items.map((it, i) => (
          <li key={it.to}>
            <Link to={it.to} className="tile">
              <span className="tile-fig" aria-hidden="true">
                <Figure pose={it.pose} size="xs" animate={false} decorative />
              </span>
              <span className="tile-body">
                <span className="tile-step">{i + 1}</span>
                <span className="tile-title">
                  {it.title}
                  {it.done && (
                    <span className="tile-done">
                      <Icon name="check" /> <span className="sr-only">Read</span>
                    </span>
                  )}
                </span>
                <span className="tile-text">{it.text}</span>
                <span className="tile-meta">{it.meta}</span>
              </span>
              <Icon name="next" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
