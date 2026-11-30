/**
 * Prayer-time reminders, as local notifications in the native app (nothing is sent
 * from a server). Scheduled for the next few days and refreshed whenever the app
 * opens or a setting changes. iOS allows at most 64 pending notifications, so we
 * keep the total under 60. A plain notification sound is used: no adhan audio is
 * bundled until a recording has been reviewed.
 */
import { native } from '../native.js';
import { FIVE, PRAYER_NAMES, formatTime, timesFor } from './compute.js';

export const DEFAULT_REMINDERS = {
  on: { fajr: false, dhuhr: false, asr: false, maghrib: false, isha: false },
  before: 0, // minutes before the prayer time
};
export const BEFORE_OPTIONS = [0, 5, 10, 15, 30];
const MAX_PENDING = 60; // iOS limit is 64
const ID_BASE = 7000; // our notification ids are 7000–7999
const label = (id) => PRAYER_NAMES.find((p) => p.id === id).label;

export const remindersAvailable = () => native.isNative && !!native.notifications;

/** Asks for notification permission if needed. Returns 'granted' | 'denied'. */
export async function ensurePermission() {
  const n = native.notifications;
  let { display } = await n.checkPermissions();
  if (display === 'prompt' || display === 'prompt-with-rationale') ({ display } = await n.requestPermissions());
  return display === 'granted' ? 'granted' : 'denied';
}

/** On Android 12+, exact timing needs a setting the person can switch on. */
export async function exactTimingStatus() {
  if (native.platform !== 'android') return 'granted';
  try {
    return (await native.notifications.checkExactNotificationSetting()).exact_alarm;
  } catch {
    return 'granted';
  }
}
export const openExactTimingSetting = () => native.notifications.changeExactNotificationSetting().catch(() => {});

/** Clears our reminders and schedules fresh ones from the current settings. Returns the count. */
export async function rescheduleReminders(prefs, now = new Date()) {
  if (!remindersAvailable()) return 0;
  const n = native.notifications;
  const pending = await n.getPending();
  const ours = pending.notifications.filter((x) => x.id >= ID_BASE && x.id < ID_BASE + 1000);
  if (ours.length) await n.cancel({ notifications: ours.map((x) => ({ id: x.id })) });

  const r = { ...DEFAULT_REMINDERS, ...prefs.reminders };
  const enabled = FIVE.filter((id) => r.on?.[id]);
  const place = prefs.place;
  if (!place || !enabled.length) return 0;
  if ((await n.checkPermissions()).display !== 'granted') return 0;

  const days = Math.max(1, Math.min(7, Math.floor(MAX_PENDING / enabled.length)));
  const list = [];
  for (let d = 0; d < days; d++) {
    const day = new Date(now.getTime() + d * 24 * 3600e3);
    const times = timesFor(day, place, prefs.times, prefs.madhhab);
    enabled.forEach((id, i) => {
      const at = new Date(times[id].getTime() - r.before * 60000);
      if (at <= now) return;
      list.push({
        id: ID_BASE + d * 10 + i,
        title: r.before ? `${label(id)} in ${r.before} minutes` : `${label(id)}`,
        body: `${label(id)} is at ${formatTime(times[id], place.tz)} in ${place.name}.`,
        schedule: { at, allowWhileIdle: true },
        extra: { pwu: true, prayer: id },
      });
    });
  }
  if (list.length) await n.schedule({ notifications: list.slice(0, MAX_PENDING) });
  return Math.min(list.length, MAX_PENDING);
}
