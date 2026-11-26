import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router';
import { PRAYERS, PRAYER_BY_ID } from '../data/prayers.js';
import { RECITATIONS, SHORT_SURAH_CHOICES } from '../data/recitations.js';
import { buildSteps, GUIDES } from '../guide/builder.js';
import { Icon } from '../components/Icon.jsx';
import { Figure, poseLabel } from '../components/Figure.jsx';
import { PageHead, ReviewBadge, RulingList, SourceList, RecitationCard, MadhhabChooser, madhhabName, Disclaimer } from '../components/common.jsx';
import { usePrefs } from '../state/prefs.jsx';
import { useUI } from '../state/ui.jsx';
import { useStepKeys, useTitle } from '../hooks.js';

export const stepHref = (mode, prayer, n) => `/${mode}/${prayer}/${n}`;

/** Resolve the current madhhab + prayer + steps from the URL, or null. */
export function useGuideRoute() {
  const { prayerId, step } = useParams();
  const { prefs } = usePrefs();
  const madhhab = prefs.madhhab;
  const prayer = PRAYER_BY_ID[prayerId];
  const steps = useMemo(() => (madhhab && prayer?.available ? buildSteps(madhhab, prayer.id) : []), [madhhab, prayer]);
  if (!steps.length) return null;
  const n = Math.min(Math.max(parseInt(step, 10) || 1, 1), steps.length);
  return { madhhab, prayer, steps, n, step: steps[n - 1] };
}

export function stepRecitations(step, surahChoice) {
  const ids = [...(step.recitations || [])];
  if (step.surahChoice) ids.push(surahChoice || 'ikhlas');
  return ids;
}

// ── Choose ───────────────────────────────────────────────
export function Choose() {
  useTitle('Choose a prayer guide');
  return (
    <div className="container narrow-wide">
      <PageHead title="Which prayer guide would you like to follow?" lede="Choose one school and the guide will stay consistent with it. You can change this later from the menu." />
      <MadhhabChooser labelledBy="page-title" />
      <p className="hint">
        <Icon name="info" /> Want to see the differences first? <Link to="/compare">Compare the four schools</Link>.
      </p>
    </div>
  );
}

// ── Bookmarks list (shared with the Bookmarks page) ─────
export function BookmarkList({ marks }) {
  return (
    <ul className="bookmark-list">
      {marks.map((b) => {
        const steps = buildSteps(b.madhhab, b.prayer);
        const idx = steps.findIndex((s) => s.uid === b.uid);
        if (idx < 0) return null;
        const s = steps[idx];
        return (
          <li key={`${b.madhhab}:${b.prayer}:${b.uid}`}>
            <Link to={stepHref('guide', b.prayer, idx + 1)}>
              <Icon name="bookmarkFilled" />
              <span>
                <strong>{s.title}</strong>
                <span className="muted">
                  {PRAYER_BY_ID[b.prayer].name} · {madhhabName(b.madhhab)}
                  {s.rakah ? ` · rak‘ah ${s.rakah}` : ''}
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

// ── Prayer picker ────────────────────────────────────────
export function GuideIndex() {
  const { prefs } = usePrefs();
  const { openDialog } = useUI();
  const { madhhab, bookmarks, progress } = prefs;
  useTitle('Prayer Guide');

  if (!madhhab) {
    return (
      <div className="container">
        <PageHead title="Prayer guide" lede="Before you begin, choose the school whose prayer you would like to learn. The guide will stay consistent with that one school." />
        <section className="section choose-section" aria-labelledby="choose-h">
          <h2 id="choose-h">Which prayer guide would you like to follow?</h2>
          <MadhhabChooser labelledBy="choose-h" showFeedback={false} />
        </section>
        <p className="hint">
          <Icon name="info" /> Not sure what the differences are? <Link to="/compare">Compare the four schools</Link> first.
        </p>
      </div>
    );
  }

  const marks = bookmarks.filter((b) => b.madhhab === madhhab);
  return (
    <div className="container">
      <PageHead title={`${madhhabName(madhhab)} prayer guide`} lede="Choose a prayer to walk through it one position at a time." eyebrow="Prayer guide" />
      <p className="current-school">
        Following the <strong>{madhhabName(madhhab)}</strong> school.{' '}
        <button type="button" className="link-btn" onClick={() => openDialog('picker')}>
          Change
        </button>
      </p>
      <ul className="prayer-grid">
        {PRAYERS.map((p) => {
          if (!p.available) {
            return (
              <li key={p.id} className="prayer-card is-unavailable">
                <span className="prayer-ar" lang="ar" dir="rtl" aria-hidden="true">
                  {p.arabic}
                </span>
                <h2 className="h3">{p.name}</h2>
                <p>{p.description}</p>
                <ReviewBadge />
                <p className="fine">{p.unavailableReason}</p>
              </li>
            );
          }
          const saved = progress[`${madhhab}:${p.id}`];
          return (
            <li key={p.id} className={`prayer-card${p.id === 'practice' ? ' is-featured' : ''}`}>
              <Link to={stepHref('guide', p.id, saved || 1)} className="prayer-link">
                <span className="prayer-ar" lang="ar" dir="rtl" aria-hidden="true">
                  {p.arabic}
                </span>
                <h2 className="h3">{p.name}</h2>
                <p>{p.description}</p>
                <span className="card-link">
                  {saved > 1 ? `Resume at step ${saved}` : p.id === 'practice' ? 'Start here' : 'Begin'} <Icon name="next" />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <p className="fine sitting-note">
        <Icon name="info" /> {GUIDES[madhhab].sittingNote}
      </p>
      {marks.length > 0 && (
        <section className="section" aria-labelledby="bm-h">
          <h2 id="bm-h">Your bookmarked steps</h2>
          <BookmarkList marks={marks} />
        </section>
      )}
      <Disclaimer compact />
    </div>
  );
}

/** /guide/:prayerId → first step (or where the user left off). */
export function GuidePrayer() {
  const { prayerId } = useParams();
  const { prefs } = usePrefs();
  const saved = prefs.progress[`${prefs.madhhab}:${prayerId}`];
  return <Navigate replace to={PRAYER_BY_ID[prayerId]?.available && prefs.madhhab ? stepHref('guide', prayerId, saved || 1) : '/guide'} />;
}

// ── A single step ────────────────────────────────────────
function SurahPicker() {
  const { prefs, update } = usePrefs();
  const cur = prefs.surahChoice || 'ikhlas';
  return (
    <fieldset className="surah-pick">
      <legend>Choose a short surah to learn</legend>
      <div className="pills">
        {SHORT_SURAH_CHOICES.map((id) => (
          <button key={id} type="button" className="pill" aria-pressed={cur === id} onClick={() => update({ surahChoice: id })}>
            {RECITATIONS[id].title.replace(/^Surah /, '')}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export function GuideStep() {
  const route = useGuideRoute();
  const { prefs, isBookmarked, toggleBookmark, saveProgress } = usePrefs();
  const { announce } = useUI();
  const [replay, setReplay] = useState(0);

  const prev = route && route.n > 1 ? stepHref('guide', route.prayer.id, route.n - 1) : null;
  const next = route && route.n < route.steps.length ? stepHref('guide', route.prayer.id, route.n + 1) : null;
  useStepKeys({ prev, next });
  useTitle(route ? `${route.step.title} · ${route.prayer.name} (${madhhabName(route.madhhab)})` : 'Prayer Guide');
  useEffect(() => {
    if (route) saveProgress(route.madhhab, route.prayer.id, route.n);
  }, [route?.madhhab, route?.prayer.id, route?.n]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!route) return <Navigate replace to="/guide" />;
  const { madhhab, prayer, steps, n, step } = route;
  const total = steps.length;
  const marked = isBookmarked(madhhab, prayer.id, step.uid);
  const recs = stepRecitations(step, prefs.surahChoice);
  const prevPose = n > 1 ? steps[n - 2].pose : null;
  const moves = prevPose && prevPose !== step.pose;

  return (
    <div className="container guide">
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link to="/guide">Prayer guide</Link> <span aria-hidden="true">›</span>{' '}
        <span>
          {prayer.name} · {madhhabName(madhhab)}
        </span>
      </nav>

      <div className="progress-wrap">
        <div className="progress" role="progressbar" aria-label="Progress through the prayer" aria-valuemin={1} aria-valuemax={total} aria-valuenow={n} aria-valuetext={`Step ${n} of ${total}`}>
          <span style={{ width: `${Math.round((n / total) * 100)}%` }} />
        </div>
        <p className="progress-meta">
          <span>
            Step {n} of {total}
          </span>
          <span>{step.rakah ? `Rak‘ah ${step.rakah} of ${prayer.rakahs}` : 'Preparing to pray'}</span>
        </p>
      </div>

      <article className="step" aria-labelledby="page-title">
        <div className="step-fig">
          <figure>
            <Figure pose={step.pose} size="lg" from={prevPose} replay={replay} />
            <figcaption>{poseLabel(step.pose)}</figcaption>
          </figure>
          {moves && (
            <button type="button" className="btn btn-ghost btn-small replay-btn" onClick={() => setReplay((r) => r + 1)}>
              <Icon name="play" /> Replay movement
            </button>
          )}
        </div>

        <div className="step-body">
          <header className="step-head">
            <p className="eyebrow">
              <span lang="ar" dir="rtl">
                {step.arabicName}
              </span>
            </p>
            <h1 id="page-title" tabIndex={-1}>
              {step.title}
            </h1>
            <div className="step-badges">
              <ReviewBadge status={step.reviewStatus} />
              <button
                type="button"
                className="btn btn-small btn-ghost"
                aria-pressed={marked}
                onClick={() => announce(toggleBookmark(madhhab, prayer.id, step.uid) ? 'Step bookmarked' : 'Bookmark removed')}
              >
                <Icon name={marked ? 'bookmarkFilled' : 'bookmark'} />
                <span>{marked ? 'Bookmarked' : 'Bookmark this step'}</span>
              </button>
            </div>
          </header>

          {step.notPractised && (
            <div className="callout">
              <Icon name="info" />
              <p>
                This stage is not part of obligatory prayers in the {madhhabName(madhhab)} school. It is shown so you understand what others may be doing.
              </p>
            </div>
          )}

          <section aria-labelledby="do-h">
            <h2 id="do-h" className="eyebrow">
              What to do
            </h2>
            <ol className="movement">
              {step.movement.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ol>
          </section>

          {step.contextNotes.map((c) => (
            <p key={c} className="context-note">
              <Icon name="info" /> {c}
            </p>
          ))}

          {recs.length > 0 && (
            <section aria-labelledby="say-h" className="say">
              <h2 id="say-h" className="eyebrow">
                What to recite
              </h2>
              {step.surahChoice && <SurahPicker />}
              {recs.map((id) => (
                <RecitationCard key={id} id={id} headingLevel={3} />
              ))}
            </section>
          )}

          <RulingList rulings={step.rulings} madhhab={madhhab} status={step.reviewStatus} />

          {step.notes?.length > 0 && (
            <ul className="notes">
              {step.notes.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          )}

          <details className="disclosure">
            <summary>
              Why might I see someone doing this differently? <Icon name="chevron" />
            </summary>
            <div className="disclosure-body">
              <p>{step.differently}</p>
              <p className="fine">These differences generally do not invalidate the prayer. They represent recognised interpretations of the Islamic sources.</p>
            </div>
          </details>

          <SourceList ids={step.sources} />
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
        <Link className="btn btn-ghost prayer-mode-btn" to={stepHref('pray', prayer.id, n)}>
          <Icon name="expand" /> Prayer Mode
        </Link>
        {next ? (
          <Link className="btn btn-primary btn-large" to={next} rel="next">
            Next <Icon name="next" />
          </Link>
        ) : (
          <Link className="btn btn-primary btn-large" to={`/guide/${prayer.id}/done`}>
            Finish <Icon name="check" />
          </Link>
        )}
      </nav>
      <p className="fine kbd-hint">Tip: use the ← and → keys to move between steps.</p>
    </div>
  );
}

export function GuideDone() {
  const { prayerId } = useParams();
  const { prefs } = usePrefs();
  const prayer = PRAYER_BY_ID[prayerId];
  useTitle('Well done');
  if (!prayer?.available || !prefs.madhhab) return <Navigate replace to="/guide" />;
  return (
    <div className="container narrow done">
      <PageHead title="You have reached the end" lede={`You have walked through ${prayer.name} according to the ${madhhabName(prefs.madhhab)} school.`} />
      <p>
        Take your time. Repeating the practice a few times — and praying alongside others at your local mosque — is the best way to learn. When something is unclear, ask a qualified teacher.
      </p>
      <div className="hero-actions">
        <Link className="btn btn-primary" to={stepHref('guide', prayer.id, 1)}>
          Practise again
        </Link>
        <Link className="btn btn-secondary" to="/guide">
          Choose another prayer
        </Link>
        <Link className="btn btn-ghost" to="/recitations">
          Learn the recitations
        </Link>
      </div>
    </div>
  );
}
