import { useMemo, useRef } from 'react';
import { Link, Navigate, useParams } from 'react-router';
import { PRAYER_BY_ID } from '../data/prayers.js';
import { buildSharedSteps } from '../guide/shared.js';
import { Icon } from '../components/Icon.jsx';
import { Figure, poseLabel } from '../components/Figure.jsx';
import { RecitationCard, ReviewNote, madhhabName } from '../components/common.jsx';
import { usePrefs } from '../state/prefs.jsx';
import { useUI } from '../state/ui.jsx';
import { useStepKeys, useSwipe, useTapOnChange, useTitle } from '../hooks.js';
import { SectionProgress, StepStrip, SurahPicker, prayerSections, stepHref, stepRecitations } from './Guide.jsx';

/** One shared step: no school chosen. Only what all four schools have in common is shown. */
export default function SharedStep() {
  const { prayerId, step } = useParams();
  const { prefs } = usePrefs();
  const { openDialog } = useUI();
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
  const recs = s.recitations ? stepRecitations(s, prefs.surahChoice) : [];

  return (
    <div className="container guide">
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link to="/guide">Prayer guide</Link> <span aria-hidden="true">›</span> <span>{prayer.name} · shared steps</span>
      </nav>

      <div className="callout shared-banner">
        <Icon name="info" />
        <p>
          <strong>Shared steps, no school chosen.</strong> Instructions and rulings differ between the four schools, so they are not shown here.{' '}
          <button type="button" className="link-btn" onClick={() => openDialog('picker')}>
            Choose a school
          </button>{' '}
          to see them.
        </p>
      </div>

      <SectionProgress sections={sections} n={n} total={total} />
      <StepStrip steps={steps} n={n} prayerId={prayer.id} mode="steps" />

      <article className="step" aria-labelledby="page-title" ref={swipeRef}>
        <div className="step-fig">
          {s.pose ? (
            <figure>
              <Figure pose={s.pose} size="lg" label={`${s.title}: ${poseLabel(s.pose)}`} />
              <figcaption>{poseLabel(s.pose)}</figcaption>
            </figure>
          ) : (
            <div className="shared-pose-variants">
              {s.poseVariants.map((variant) => (
                <figure key={variant.pose}>
                  <Figure pose={variant.pose} size="sm" animate={false} label={`${poseLabel(variant.pose)}: ${variant.schools.map(madhhabName).join(', ')}`} />
                  <figcaption>
                    <strong>{variant.schools.map(madhhabName).join(' · ')}</strong><br />
                    {poseLabel(variant.pose)}
                  </figcaption>
                </figure>
              ))}
              <p className="fine">{s.poseDiffers === 'hands' ? 'Hand placement' : 'The sitting position'} differs between schools. Choose a school for its instructions.</p>
            </div>
          )}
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
        <span />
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
