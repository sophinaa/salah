import { useEffect, useRef } from 'react';
import { Link, Navigate } from 'react-router';
import { schoolStepNumber } from '../guide/shared.js';
import { RECITATIONS } from '../data/recitations.js';
import { Icon } from '../components/Icon.jsx';
import { Figure, poseLabel } from '../components/Figure.jsx';
import { usePrefs } from '../state/prefs.jsx';
import { useStepKeys, useSwipe, useTapOnChange, useTitle } from '../hooks.js';
import { stepHref, stepRecitations, useGuideRoute } from './Guide.jsx';

const PRAYER_MODE_NOTE = 'This learning mode is intended for practice. Once you know the prayer, avoid relying on a screen during salah.';

/** Distraction-free view: only the current position and its recitation. */
export default function PrayerMode({ shared = false }) {
  const route = useGuideRoute(shared);
  const mode = shared ? 'pray/shared' : 'pray';
  const { prefs } = usePrefs();
  const prev = route && route.n > 1 ? stepHref(mode, route.prayer.id, route.n - 1) : null;
  const next = route && route.n < route.steps.length ? stepHref(mode, route.prayer.id, route.n + 1) : null;
  const exit = route ? stepHref(shared ? 'steps' : 'guide', route.prayer.id, route.n) : '/guide';
  useStepKeys({ prev, next, exit });
  const swipeRef = useRef(null);
  useSwipe(swipeRef, { prev, next });
  useTitle(route ? `Prayer Mode · ${route.step.title}` : 'Prayer Mode');
  useTapOnChange(route?.n);

  useEffect(() => {
    document.body.classList.add('immersive');
    return () => document.body.classList.remove('immersive');
  }, []);

  if (!route) return <Navigate replace to="/guide" />;
  const { prayer, steps, n, step } = route;
  if (shared && prefs.madhhab) {
    return <Navigate replace to={stepHref('pray', prayer.id, schoolStepNumber(prefs.madhhab, prayer.id, step.uid))} />;
  }
  const recs = stepRecitations(step, prefs.surahChoice)
    .map((id) => RECITATIONS[id])
    .filter((r) => r?.lines);

  return (
    <div className="pm" ref={swipeRef}>
      <header className="pm-top">
        <p className="pm-note">
          <Icon name="info" /> {PRAYER_MODE_NOTE}
        </p>
        <Link className="btn btn-ghost btn-small pm-exit" to={exit}>
          <Icon name="close" /> Exit
        </Link>
      </header>
      <main className="pm-main">
        <div className="pm-fig">
          <Figure pose={step.pose || step.illustrationPose} size="lg" label={`${step.title}: ${poseLabel(step.pose || step.illustrationPose)}`} />
        </div>
        <p className="pm-count">
          {n} / {steps.length}
          {step.rakah ? ` · Rak‘ah ${step.rakah}` : ''}
        </p>
        <h1 id="page-title" tabIndex={-1} className="pm-title">
          {step.title}
        </h1>
        <div className="pm-recs">
          {recs.flatMap((rec) =>
            rec.lines.map((l) => (
              <div key={l.ar}>
                <p className="arabic pm-ar" lang="ar" dir="rtl">
                  {l.ar}{rec.repeatCount && <> <bdi className="rec-repeat pm-repeat" dir="ltr" lang="en" aria-label={rec.repeat} title={rec.repeat}>×{rec.repeatCount}</bdi></>}
                </p>
                {prefs.showTransliteration && <p className="translit">{l.tr}</p>}
              </div>
            ))
          )}
          {recs.length === 0 && <p className="pm-move">{shared ? (step.recitations === null ? 'Recitations differ between schools. Choose a school in the guide for its words.' : step.title) : step.movement[0]}</p>}
        </div>
      </main>
      <nav className="pm-nav" aria-label="Step navigation">
        {prev ? (
          <Link className="btn btn-secondary btn-xl" rel="prev" to={prev}>
            <Icon name="prev" />
            <span>Previous</span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link className="btn btn-primary btn-xl" rel="next" to={next}>
            <span>Next</span>
            <Icon name="next" />
          </Link>
        ) : (
          <Link className="btn btn-primary btn-xl" to={shared ? '/guide' : `/guide/${prayer.id}/done`}>
            <span>Finish</span>
            <Icon name="check" />
          </Link>
        )}
      </nav>
    </div>
  );
}
