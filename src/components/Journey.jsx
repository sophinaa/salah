import { Link } from 'react-router';
import { Icon } from './Icon.jsx';
import { madhhabName } from './common.jsx';
import { usePrefs } from '../state/prefs.jsx';
import { PRAYER_BY_ID } from '../data/prayers.js';

/**
 * The learning path through the site. Each step knows when it is done, so the
 * home page can show where the learner is and what to do next.
 */
export function useJourney() {
  const { prefs } = usePrefs();
  const { seen, madhhab, progress, quizBest, recitationStatus } = prefs;

  // Furthest point reached in any prayer for the chosen school.
  const inProgress = madhhab
    ? Object.entries(progress)
        .filter(([k, n]) => k.startsWith(`${madhhab}:`) && n > 1)
        .map(([k, n]) => ({ prayer: PRAYER_BY_ID[k.split(':')[1]], n }))
        .filter((x) => x.prayer)[0]
    : null;

  const steps = [
    {
      id: 'madhhabs',
      title: 'Understand the four madhhabs',
      text: 'A short introduction to each school and what they share.',
      to: '/madhhabs',
      done: !!seen.madhhabs,
    },
    {
      id: 'compare',
      title: 'See where their prayer differs',
      text: 'Walk through eight topics, one at a time.',
      to: '/compare',
      done: !!seen.compare,
    },
    {
      id: 'choose',
      title: 'Choose your prayer guide',
      text: madhhab ? `You are following the ${madhhabName(madhhab)} guide.` : 'Pick the school your teacher or community follows.',
      to: '/choose',
      done: !!madhhab,
    },
    {
      id: 'learn',
      title: 'Learn the prayer step by step',
      text: inProgress ? `You reached step ${inProgress.n} of ${inProgress.prayer.name}.` : 'Begin with the gentle two-rak‘ah practice.',
      to: inProgress ? `/guide/${inProgress.prayer.id}/${inProgress.n}` : '/guide/practice',
      action: inProgress ? 'Continue' : 'Start',
      done: !!seen.guideDone,
    },
    {
      id: 'practise',
      title: 'Practise and memorise',
      text: 'Short exercises and a memorise mode for each recitation.',
      to: '/practise',
      done: Object.keys(quizBest).length > 0 || Object.values(recitationStatus).includes('learned'),
    },
  ];
  const current = steps.find((s) => !s.done) || null;
  return { steps, current };
}

export function JourneyList() {
  const { steps, current } = useJourney();
  return (
    <ol className="journey">
      {steps.map((s, i) => {
        const isCurrent = current?.id === s.id;
        return (
          <li key={s.id} className={`journey-step${s.done ? ' is-done' : ''}${isCurrent ? ' is-current' : ''}`}>
            <span className="journey-mark" aria-hidden="true">
              {s.done ? <Icon name="check" /> : i + 1}
            </span>
            <div className="journey-body">
              <h3>
                <Link to={s.to}>{s.title}</Link>
                {s.done && <span className="sr-only"> (done)</span>}
              </h3>
              <p>{s.text}</p>
            </div>
            {isCurrent && (
              <Link className="btn btn-primary btn-small journey-go" to={s.to} aria-label={`${s.action || 'Start'}: ${s.title}`}>
                {s.action || 'Start'} <Icon name="next" />
              </Link>
            )}
          </li>
        );
      })}
    </ol>
  );
}
