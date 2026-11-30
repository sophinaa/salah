import { useMemo, useRef } from 'react';
import { Link, Navigate, useParams } from 'react-router';
import { PRAYER_BY_ID } from '../data/prayers.js';
import { buildSharedSteps, schoolStepNumber } from '../guide/shared.js';
import { Icon } from '../components/Icon.jsx';
import { Figure, poseLabel } from '../components/Figure.jsx';
import { RecitationCard, ReviewNote } from '../components/common.jsx';
import { usePrefs } from '../state/prefs.jsx';
import { useStepKeys, useSwipe, useTapOnChange, useTitle } from '../hooks.js';
import { SectionProgress, StepStrip, SurahPicker, prayerSections, stepHref, stepRecitations } from './Guide.jsx';

/** One shared step: no school chosen. Only what all four schools have in common is shown. */
export default function SharedStep() {
  const { prayerId, step } = useParams();
  const { prefs } = usePrefs();
  const prayer = PRAYER_BY_ID[prayerId];
  const steps = useMemo(() => (prayer?.available ? buildSharedSteps(prayer.id) : []), [prayer]);
  const total = steps.length;
  const n = Math.min(Math.max(parseInt(step, 10) || 1, 1), total || 1);
  const s = steps[n - 1];
  const prev = n > 1 ? stepHref('steps', prayerId, n - 1) : null;
  const next = n < total ? stepHref('steps', prayerId, n + 1) : null;
  useStepKeys({ prev, next, exit: '/guide' });
  const swipeRef = useRef(null);
  useSwipe(swipeRef, { prev, next });
  useTapOnChange(n);
  useTitle(s ? `${s.title} · ${prayer.name} (shared steps)` : 'Shared steps');
  const sections = useMemo(() => (steps.length ? prayerSections(steps, prayer) : []), [steps, prayer]);

  if (!s) return <Navigate replace to="/guide" />;
  if (prefs.madhhab) {
    return <Navigate replace to={stepHref('guide', prayerId, schoolStepNumber(prefs.madhhab, prayerId, s.uid))} />;
  }
  const recs = s.recitations ? stepRecitations(s, prefs.surahChoice) : [];

  return (
    <div className="container guide">
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link to="/guide">Prayer guide</Link> <span aria-hidden="true">›</span> <span>{prayer.name} · shared steps</span>
      </nav>

      <SectionProgress sections={sections} n={n} total={total} />
      <StepStrip steps={steps} n={n} prayerId={prayer.id} mode="steps" />

      <article className="step" aria-labelledby="page-title" ref={swipeRef}>
        <div className="step-fig">
          <figure>
            <Figure pose={s.illustrationPose} size="lg" label={`${s.title}: ${poseLabel(s.illustrationPose)}`} />
            <figcaption>{poseLabel(s.illustrationPose)}</figcaption>
          </figure>
          {s.poseDiffers && <p className="fine">Illustrative posture. {s.poseDiffers === 'hands' ? 'Hand placement' : 'Sitting details'} differs between schools.</p>}
        </div>

        <div className="step-body">
          <header className="step-head">
            {s.arabicName && (
              <p className="step-ar" lang="ar" dir="rtl">
                {s.arabicName}
              </p>
            )}
            <h1 id="page-title" tabIndex={-1}>
              {s.title}
            </h1>
            <ReviewNote statuses={[s.reviewStatus]} />
          </header>

          <section aria-labelledby="say-h" className="step-block">
            <h2 id="say-h" className="block-h">
              What to say
            </h2>
            {s.recitations === null ? (
              <p className="callout differs">The words said here differ between the schools. Choose a school to see them.</p>
            ) : recs.length ? (
              <>
                {s.surahChoice && <SurahPicker />}
                {recs.map((id) => (
                  <RecitationCard key={id} id={id} headingLevel={3} memorise={false} />
                ))}
              </>
            ) : (
              <p className="muted">No recitation is listed for this step.</p>
            )}
          </section>
        </div>
      </article>

      <nav className="step-nav" aria-label="Step navigation">
        {prev ? (
          <Link className="btn btn-secondary btn-large" to={prev} rel="prev">
            <Icon name="prev" /> Previous
          </Link>
        ) : (
          <span />
        )}
        <Link className="btn btn-ghost prayer-mode-btn" to={stepHref('pray/shared', prayer.id, n)} aria-label="Full screen" title="Full screen">
          <Icon name="expand" /> <span className="pm-label">Full screen</span>
        </Link>
        {next ? (
          <Link className="btn btn-primary btn-large" to={next} rel="next">
            Next <Icon name="next" />
          </Link>
        ) : (
          <Link className="btn btn-primary btn-large" to="/guide">
            Finish <Icon name="check" />
          </Link>
        )}
      </nav>
    </div>
  );
}
