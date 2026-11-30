import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { Icon } from '../components/Icon.jsx';
import { PageHead, madhhabName } from '../components/common.jsx';
import { usePrefs } from '../state/prefs.jsx';
import { useUI } from '../state/ui.jsx';
import { useNow, useTitle } from '../hooks.js';
import CITIES from '../times/cities.json';
import { locateDevice, locationError } from '../times/location.js';
import { DEFAULT_TIMES, HIGH_LAT_RULES, METHODS, PRAYER_NAMES, asrFor, formatTime, hijriDate, methodFor, prayerNow } from '../times/compute.js';
import { NotificationSettings } from '../components/NotificationSettings.jsx';

/** Choose a location: the device's (asked only on a tap) or a city from the bundled list. */
function LocationPicker({ onDone }) {
  const { update } = usePrefs();
  const { announce } = useUI();
  const [q, setQ] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const matches = useMemo(() => {
    const n = q.trim().toLowerCase();
    if (n.length < 2) return [];
    return CITIES.filter((c) => c.name.toLowerCase().includes(n) || c.country.toLowerCase().startsWith(n)).slice(0, 8);
  }, [q]);

  const choose = (place) => {
    update({ place });
    announce(`Location set to ${place.name}`);
    onDone?.();
  };
  const useDevice = async () => {
    setBusy(true);
    setError('');
    try {
      choose(await locateDevice());
    } catch (e) {
      setError(locationError(e));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="loc-picker">
      <div className="callout">
        <Icon name="info" />
        <p>
          <strong>Why location?</strong> Prayer times and the qibla depend on where you are. Your location is used only on this device to work them out. It is never sent anywhere, and it is rounded to about 100 metres.
        </p>
      </div>
      <button type="button" className="btn btn-primary" onClick={useDevice} disabled={busy}>
        <Icon name="qibla" /> {busy ? 'Finding your location…' : 'Use my location'}
      </button>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <label className="field">
        <span>Or search for your town or city</span>
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. Glasgow" autoComplete="off" />
      </label>
      {q.trim().length >= 2 && (
        <ul className="city-list" aria-label="Matching places">
          {matches.map((c) => (
            <li key={`${c.name}-${c.country}`}>
              <button type="button" onClick={() => choose({ ...c, source: 'city' })}>
                <span>{c.name}</span>
                <span className="muted">{c.country}</span>
              </button>
            </li>
          ))}
          {matches.length === 0 && <li className="muted city-none">No match in the built-in list. Try the nearest larger town, or use your location.</li>}
        </ul>
      )}
    </div>
  );
}

function Adjustments() {
  const { prefs, setTimes } = usePrefs();
  const adjust = prefs.times.adjust;
  const set = (id, v) => setTimes({ adjust: { ...adjust, [id]: Math.max(-60, Math.min(60, v)) } });
  return (
    <fieldset>
      <legend>Adjust to match your mosque</legend>
      <p className="fine">Move any time earlier or later by whole minutes.</p>
      <ul className="adjust-list">
        {PRAYER_NAMES.map((p) => (
          <li key={p.id}>
            <span className="adjust-name">{p.label}</span>
            <button type="button" className="icon-btn" aria-label={`${p.label}: one minute earlier`} onClick={() => set(p.id, adjust[p.id] - 1)}>
              <span aria-hidden="true">−</span>
            </button>
            <output className="adjust-value" aria-live="polite" aria-label={`${p.label} adjustment`}>
              {adjust[p.id] > 0 ? `+${adjust[p.id]}` : adjust[p.id]} min
            </output>
            <button type="button" className="icon-btn" aria-label={`${p.label}: one minute later`} onClick={() => set(p.id, adjust[p.id] + 1)}>
              <span aria-hidden="true">+</span>
            </button>
          </li>
        ))}
      </ul>
    </fieldset>
  );
}

export default function Times() {
  useTitle('Prayer times');
  const { prefs, setTimes } = usePrefs();
  const now = useNow();
  const [changing, setChanging] = useState(false);
  const place = prefs.place;
  const t = prefs.times;
  const info = place ? prayerNow(now, place, t, prefs.madhhab) : null;

  return (
    <div className="container narrow">
      <PageHead title="Prayer times" lede="Calculated on this device for your location. They may differ by a few minutes from your local mosque: use the adjustments below to match it." />

      <section className="section-tight" aria-labelledby="loc-h">
        <h2 id="loc-h" className="h3">Location</h2>
        {place && !changing ? (
          <div className="loc-current">
            <p>
              <strong>{place.name}</strong>
              {place.country && <span className="muted"> · {place.country}</span>}
              {place.source === 'device' && <span className="muted"> · from this device</span>}
            </p>
            <button type="button" className="btn btn-secondary btn-small" onClick={() => setChanging(true)}>
              Change
            </button>
          </div>
        ) : (
          <LocationPicker onDone={() => setChanging(false)} />
        )}
      </section>

      {info && (
        <section className="section-tight" aria-labelledby="today-h">
          <h2 id="today-h" className="h3">
            Today{hijriDate(now, place.tz) && <span className="muted h-sub"> · {hijriDate(now, place.tz)}</span>}
          </h2>
          <ol className="times-list times-list-page">
            {PRAYER_NAMES.map((p) => (
              <li key={p.id} className={`${p.id === info.current ? 'is-current' : ''}${p.id === 'sunrise' ? ' is-sunrise' : ''}`} aria-current={p.id === info.current ? 'time' : undefined}>
                <span className="times-name">{p.label}</span>
                <span className="times-time">{formatTime(info.today[p.id], place.tz)}</span>
              </li>
            ))}
          </ol>
          <p className="fine">The Hijri date follows the Umm al-Qura calendar and may differ by a day from local moonsighting.</p>
        </section>
      )}

      {place && <NotificationSettings />}

      {place && (
        <section className="section-tight settings-form" aria-labelledby="calc-h">
          <h2 id="calc-h" className="h3">Calculation</h2>
          <label className="field">
            <span>Method</span>
            <select value={t.method} onChange={(e) => setTimes({ method: e.target.value })}>
              <option value="auto">Automatic: {METHODS.find((m) => m.id === methodFor(DEFAULT_TIMES, place))?.label}</option>
              {METHODS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.label}
                </option>
              ))}
            </select>
          </label>
          <fieldset>
            <legend>Asr time</legend>
            <div className="radio-row">
              {[
                ['auto', prefs.madhhab ? `From your guide (${madhhabName(prefs.madhhab)}): ${asrFor(DEFAULT_TIMES, prefs.madhhab) === 'hanafi' ? 'Hanafi Asr' : 'standard Asr'}` : 'From your guide: standard Asr until you choose one'],
                ['standard', 'Standard (Shafi‘i, Maliki, Hanbali)'],
                ['hanafi', 'Hanafi (later)'],
              ].map(([v, l]) => (
                <label className="radio" key={v}>
                  <input type="radio" name="asr" checked={t.asr === v} onChange={() => setTimes({ asr: v })} />
                  <span>{l}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <label className="field">
            <span>High-latitude rule</span>
            <select value={t.highLat} onChange={(e) => setTimes({ highLat: e.target.value })}>
              {HIGH_LAT_RULES.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.label}
                </option>
              ))}
            </select>
            <small className="fine">Matters in places like Scotland in summer, when the sky never gets fully dark.</small>
          </label>
          <Adjustments />
        </section>
      )}

      <p className="hero-actions">
        <Link className="btn btn-secondary" to="/qibla">
          <Icon name="qibla" /> Qibla direction
        </Link>
      </p>
    </div>
  );
}
