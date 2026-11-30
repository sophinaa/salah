import { LocationButton } from './LocationButton.jsx';
import { Link } from 'react-router';
import { Icon } from './Icon.jsx';
import { usePrefs } from '../state/prefs.jsx';
import { useNow } from '../hooks.js';
import { PRAYER_NAMES, formatTime, hijriDate, prayerNow, untilText } from '../times/compute.js';

const label = (id) => PRAYER_NAMES.find((p) => p.id === id)?.label;

/**
 * Home: the next prayer with a countdown, today's times (the current prayer
 * highlighted) and the Hijri date. Without a location, it explains what is needed.
 */
export function PrayerTimesCard() {
  const { prefs } = usePrefs();
  const now = useNow();
  const place = prefs.place;

  if (!place) {
    return (
      <section className="times-card is-setup" aria-labelledby="times-h">
        <h2 id="times-h" className="times-next">
          <Icon name="times" /> Prayer times
        </h2>
        <p>Add your town or city to see today’s prayer times, a countdown to the next prayer, and the qibla direction. Everything is worked out on this device.</p>
        <LocationButton />
        <Link className="btn btn-secondary" to="/times">
          Choose a city <Icon name="next" />
        </Link>
      </section>
    );
  }

  const { current, next, nextTime, today } = prayerNow(now, place, prefs.times, prefs.madhhab);
  const hijri = hijriDate(now, place.tz);
  return (
    <section className="times-card" aria-labelledby="times-h">
      <div className="times-top">
        <h2 id="times-h" className="times-next">
          Next: {label(next)} <span className="times-in">in {untilText(now, nextTime)}</span>
        </h2>
        <p className="times-meta">
          {place.name}
          {hijri && <> · {hijri}</>}
        </p>
      </div>
      <ol className="times-list" aria-label="Today’s prayer times">
        {PRAYER_NAMES.map((p) => (
          <li key={p.id} className={`${p.id === current ? 'is-current' : ''}${p.id === 'sunrise' ? ' is-sunrise' : ''}`} aria-current={p.id === current ? 'time' : undefined}>
            <span className="times-name">{p.label}</span>
            <span className="times-time">{formatTime(today[p.id], place.tz)}</span>
            {p.id === current && <span className="sr-only"> (now)</span>}
          </li>
        ))}
      </ol>
      <div className="times-actions">
        <Link className="btn btn-secondary btn-small" to="/times">
          <Icon name="settings" /> Times and settings
        </Link>
        <Link className="btn btn-secondary btn-small" to="/qibla">
          <Icon name="qibla" /> Qibla
        </Link>
      </div>
    </section>
  );
}
