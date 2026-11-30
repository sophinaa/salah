import { useEffect, useState } from 'react';
import { usePrefs } from '../state/prefs.jsx';
import { useUI } from '../state/ui.jsx';
import { native } from '../native.js';
import { PRAYER_NAMES } from '../times/compute.js';
import { BEFORE_OPTIONS, DEFAULT_REMINDERS, ensurePermission, exactTimingStatus, openExactTimingSetting, remindersAvailable, rescheduleReminders } from '../times/reminders.js';

const FIVE_NAMES = PRAYER_NAMES.filter((p) => p.id !== 'sunrise');

/**
 * Keeps scheduled reminders in step with the settings: on app open, when the app
 * comes back to the front, and after any change. Renders nothing.
 */
export function ReminderSync() {
  const { prefs } = usePrefs();
  const key = JSON.stringify([prefs.reminders, prefs.place, prefs.times, prefs.madhhab]);
  useEffect(() => {
    if (!remindersAvailable()) return;
    rescheduleReminders(prefs).catch(() => {});
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!native.app) return;
    const sub = native.app.addListener('appStateChange', ({ isActive }) => isActive && rescheduleReminders(prefs).catch(() => {}));
    return () => {
      sub.then((s) => s.remove());
    };
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}

/** Prayer reminder settings: per-prayer switches and how early to remind. */
export function NotificationSettings() {
  const { prefs, update } = usePrefs();
  const { announce } = useUI();
  const [permission, setPermission] = useState(null);
  const [exact, setExact] = useState('granted');
  const r = { ...DEFAULT_REMINDERS, ...prefs.reminders };

  useEffect(() => {
    if (!remindersAvailable()) return;
    native.notifications.checkPermissions().then((p) => setPermission(p.display));
    exactTimingStatus().then(setExact);
  }, []);

  if (!remindersAvailable()) {
    return (
      <section className="section-tight" aria-labelledby="notif-h">
        <h2 id="notif-h" className="h3">Prayer reminders</h2>
        <p className="muted">Reminders are not available on the website. They work in the Pray With Understanding app for Android and iPhone.</p>
      </section>
    );
  }

  const toggle = async (id, on) => {
    if (on && permission !== 'granted') {
      const p = await ensurePermission();
      setPermission(p);
      if (p !== 'granted') return announce('Notifications are switched off for this app');
    }
    update({ reminders: { ...r, on: { ...r.on, [id]: on } } });
  };
  const any = Object.values(r.on).some(Boolean);

  return (
    <section className="section-tight settings-form" aria-labelledby="notif-h">
      <h2 id="notif-h" className="h3">Prayer reminders</h2>
      {permission === 'denied' && (
        <p className="callout">Notifications are switched off for this app. You can turn them on in your phone’s Settings, under Pray With Understanding.</p>
      )}
      <fieldset>
        <legend>Remind me at</legend>
        {FIVE_NAMES.map((p) => (
          <label className="switch" key={p.id}>
            <input type="checkbox" checked={!!r.on[p.id]} onChange={(e) => toggle(p.id, e.target.checked)} />
            <span>{p.label}</span>
          </label>
        ))}
      </fieldset>
      <label className="field">
        <span>When</span>
        <select value={r.before} onChange={(e) => update({ reminders: { ...r, before: Number(e.target.value) } })}>
          {BEFORE_OPTIONS.map((m) => (
            <option key={m} value={m}>
              {m ? `${m} minutes before` : 'At the prayer time'}
            </option>
          ))}
        </select>
      </label>
      {any && exact !== 'granted' && (
        <div className="callout">
          <p>
            Your phone may deliver reminders a few minutes late. To have them on time, allow “Alarms and reminders” for this app.{' '}
            <button type="button" className="btn btn-secondary btn-small" onClick={() => openExactTimingSetting().then(() => exactTimingStatus().then(setExact))}>
              Open setting
            </button>
          </p>
        </div>
      )}
      <p className="fine">Reminders use your phone’s normal notification sound and are set up on this device for the next few days. Opening the app keeps them up to date.</p>
    </section>
  );
}
