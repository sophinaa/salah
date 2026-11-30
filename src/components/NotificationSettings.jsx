import { native } from '../native.js';

/** Adhan reminders. They need the installed app (completed in the native phase). */
export function NotificationSettings() {
  if (native.isNative) return null;
  return (
    <section className="section-tight" aria-labelledby="notif-h">
      <h2 id="notif-h" className="h3">Prayer reminders</h2>
      <p className="muted">Reminders at prayer times are not available on the website. They work in the Pray With Understanding app for Android and iPhone.</p>
    </section>
  );
}
