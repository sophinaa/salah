import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router';
import { PRAYERS, PRAYER_BY_ID } from '../data/prayers.js';
import { RECITATIONS, SHORT_SURAH_CHOICES } from '../data/recitations.js';
import { buildSteps, GUIDES } from '../guide/builder.js';
import { Icon } from '../components/Icon.jsx';
import { Figure, poseLabel } from '../components/Figure.jsx';
import { PageHead, ReviewNote, RulingList, SourceStatus, RecitationCard, MadhhabChooser, madhhabName, NextStep } from '../components/common.jsx';
import { usePrefs } from '../state/prefs.jsx';
import { useUI } from '../state/ui.jsx';
import { useMarkSeen, useReducedMotion, useStepKeys, useSwipe, useTapOnChange, useTitle } from '../hooks.js';

/** One dot per obligatory rak‘ah: filled where the recitation is generally aloud. */
function RakahDots({ prayer }) {
  return (
    <span className="rakah-dots" aria-hidden="true">
      {Array.from({ length: prayer.rakahs }, (_, k) => (
        <i key={k} className={prayer.audible.includes(k + 1) ? 'is-aloud' : undefined} />
      ))}
    </span>
  );
}

export const stepHref = (mode, prayer, n) => `/${mode}/${prayer}/${n}`;

/**
 * The whole prayer as a row of small figures: done steps quieter, the current one
 * highlighted, upcoming ones visible. The row scrolls itself so the current step and
 * the next few stay in view; it never scrolls the page.
 */
function StepStrip({ steps, n, prayerId }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    const strip = ref.current;
    const el = strip?.children[n - 1];
    if (!strip || !el) return;
    strip.scrollTo({ left: el.offsetLeft - strip.clientWidth * 0.3, behavior: reduce ? 'auto' : 'smooth' });
  }, [n, reduce]);
  return (
    <nav className="step-strip-wrap" aria-label="All steps">
      <ol className="step-strip" ref={ref}>
        {steps.map((s, k) => {
          const state = k + 1 === n ? 'is-current' : k + 1 < n ? 'is-done' : 'is-next';
          return (
            <li key={s.uid + k}>
              <Link className={`strip-step ${state}`} to={stepHref('guide', prayerId, k + 1)} aria-current={k + 1 === n ? 'step' : undefined}>
                <Figure pose={s.pose} size="xs" animate={false} decorative />
                <span className="strip-n">{k + 1}</span>
                <span className="strip-title">{s.title}</span>
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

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

// ── Sections: how a prayer is arranged ──────────────────
const ENDING = new Set(['finalTashahhud', 'salawat', 'finalDua', 'taslim']);

/** Split a prayer's steps into Getting ready / Rak‘ah 1…n / Ending the prayer. */
function prayerSections(steps, prayer) {
  const sections = [];
  steps.forEach((st, i) => {
    const id = st.rakah === 0 ? 'ready' : ENDING.has(st.key) ? 'ending' : `r${st.rakah}`;
    let sec = sections.at(-1);
    if (!sec || sec.id !== id) {
      const label = id === 'ready' ? 'Getting ready' : id === 'ending' ? 'Ending the prayer' : `Rak‘ah ${st.rakah} of ${prayer.rakahs}`;
      sec = { id, label, start: i + 1, count: 0 };
      sections.push(sec);
    }
    sec.count++;
  });
  return sections;
}

// ── Prayer picker ────────────────────────────────────────
export function GuideIndex() {
  const { prefs } = usePrefs();
  const { openDialog } = useUI();
  const { madhhab, bookmarks, progress } = prefs;
  useTitle('Prayer Guide');

  if (!madhhab) {
    return (
      <div className="container narrow-wide">
        <PageHead title="Which prayer guide would you like to follow?" lede="The guide follows one school from start to finish, so its steps stay consistent. Choose the school your teacher or community follows." />
        <MadhhabChooser labelledBy="page-title" showFeedback={false} />
        <p className="hint">
          <Icon name="info" /> Not sure what the differences are? <Link to="/compare">Compare the four schools</Link> first.
        </p>
      </div>
    );
  }

  const practice = PRAYER_BY_ID.practice;
  const savedPractice = progress[`${madhhab}:practice`];
  const daily = PRAYERS.filter((p) => p.id !== 'practice' && p.available);
  const unavailable = PRAYERS.filter((p) => !p.available);
  const marks = bookmarks.filter((b) => b.madhhab === madhhab);

  return (
    <div className="container narrow-wide">
      <PageHead title={`Your ${madhhabName(madhhab)} prayer guide`} lede="Start with the practice prayer. When it feels familiar, move on to the daily prayers." />
      <p className="current-school">
        Following the <strong>{madhhabName(madhhab)}</strong> school ·{' '}
        <button type="button" className="link-btn" onClick={() => openDialog('picker')}>
          change
        </button>
      </p>

      <Link to={`/guide/${practice.id}`} className="feature-card">
        <span className="feature-fig" aria-hidden="true">
          <Figure pose="takbir" size="sm" animate={false} decorative />
        </span>
        <span className="feature-body">
          <span className="eyebrow">{savedPractice > 1 ? 'Continue' : 'Start here'}</span>
          <span className="feature-title">{practice.name}</span>
          <span className="feature-text">{practice.description}</span>
          <span className="btn btn-primary btn-small feature-btn">
            {savedPractice > 1 ? `Resume at step ${savedPractice}` : 'Begin'} <Icon name="next" />
          </span>
        </span>
      </Link>

      <section className="section-tight" aria-labelledby="daily-h">
        <h2 id="daily-h" className="h3">
          The five daily prayers
        </h2>
        <ul className="prayer-rows">
          {daily.map((p) => {
            const saved = progress[`${madhhab}:${p.id}`];
            return (
              <li key={p.id}>
                <Link to={`/guide/${p.id}`}>
                  <span className="row-name">{p.name}</span>
                  <span className="row-ar" lang="ar" dir="rtl" aria-hidden="true">
                    {p.arabic}
                  </span>
                  <span className="row-meta">
                    <RakahDots prayer={p} />
                    {saved > 1 ? <span>Resume at step {saved}</span> : <span className="sr-only">{p.rakahs} rak‘ahs</span>}
                  </span>
                  <Icon name="next" />
                </Link>
              </li>
            );
          })}
          {unavailable.map((p) => (
            <li key={p.id} className="is-unavailable">
              <span>
                <span className="row-name">{p.name}</span>
                <span className="row-meta">Coming after scholarly review</span>
              </span>
            </li>
          ))}
        </ul>
        <p className="dots-key" aria-hidden="true">
          <span>
            <span className="rakah-dots"><i className="is-aloud" /></span> rak‘ah generally recited aloud
          </span>
          <span>
            <span className="rakah-dots"><i /></span> recited quietly
          </span>
        </p>
      </section>

      {marks.length > 0 && (
        <details className="disclosure disclosure-quiet">
          <summary>
            Your bookmarked steps <span className="count">{marks.length}</span>
            <Icon name="chevron" />
          </summary>
          <div className="disclosure-body">
            <BookmarkList marks={marks} />
          </div>
        </details>
      )}
    </div>
  );
}

// ── Intro to one prayer ──────────────────────────────────
export function GuidePrayer() {
  const { prayerId } = useParams();
  const { prefs } = usePrefs();
  const madhhab = prefs.madhhab;
  const prayer = PRAYER_BY_ID[prayerId];
  const steps = useMemo(() => (madhhab && prayer?.available ? buildSteps(madhhab, prayer.id) : []), [madhhab, prayer]);
  useTitle(prayer ? `${prayer.name} · ${madhhabName(madhhab)}` : 'Prayer Guide');
  if (!steps.length) return <Navigate replace to="/guide" />;

  const saved = prefs.progress[`${madhhab}:${prayer.id}`];
  const sections = prayerSections(steps, prayer);

  return (
    <div className="container narrow">
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link to="/guide">Prayer guide</Link>
      </nav>
      <PageHead eyebrow={`${madhhabName(madhhab)} guide`} title={prayer.name} lede={`${steps.length} short steps, one position at a time. There is no rush. Move on when you feel ready.`} />

      <ol className="section-map" aria-label="How this prayer is arranged">
        {sections.map((sec) => (
          <li key={sec.id}>
            <Link to={stepHref('guide', prayer.id, sec.start)}>
              <span className="map-label">{sec.label}</span>
              <span className="map-count">{sec.count} steps</span>
            </Link>
          </li>
        ))}
      </ol>

      <div className="hero-actions">
        {saved > 1 ? (
          <>
            <Link className="btn btn-primary btn-large" to={stepHref('guide', prayer.id, saved)}>
              Resume at step {saved} <Icon name="next" />
            </Link>
            <Link className="btn btn-secondary btn-large" to={stepHref('guide', prayer.id, 1)}>
              Start from the beginning
            </Link>
          </>
        ) : (
          <Link className="btn btn-primary btn-large" to={stepHref('guide', prayer.id, 1)}>
            Begin <Icon name="next" />
          </Link>
        )}
      </div>

      <ul className="tips">
        <li>Each step shows the position, what to do and what to say. Extra detail is folded away until you want it.</li>
        <li>On a keyboard, use the ← and → keys to move between steps.</li>
        <li>Prayer Mode shows only the position and recitation, for practising at home.</li>
      </ul>
      <p className="fine">
        {GUIDES[madhhab].sittingNote} This guide is educational and awaiting scholarly review; please learn with a qualified teacher where you can.
      </p>
    </div>
  );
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

/** Progress bar split into the prayer's sections, so it is clear where you are. */
function SectionProgress({ sections, n, total }) {
  const cur = sections.find((s) => n >= s.start && n < s.start + s.count);
  return (
    <div className="progress-wrap">
      <div className="progress progress-sections" role="progressbar" aria-label="Progress through the prayer" aria-valuemin={1} aria-valuemax={total} aria-valuenow={n} aria-valuetext={`Step ${n} of ${total}, ${cur.label}`}>
        {sections.map((s) => {
          const fill = Math.max(0, Math.min(1, (n - s.start + 1) / s.count));
          return (
            <span key={s.id} className="seg" style={{ flex: s.count }}>
              <span style={{ width: `${fill * 100}%` }} />
            </span>
          );
        })}
      </div>
      <p className="progress-meta">
        <span>{cur.label}</span>
        <span>
          Step {n} of {total}
        </span>
      </p>
    </div>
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
  const swipeRef = useRef(null);
  useSwipe(swipeRef, { prev, next });
  useTitle(route ? `${route.step.title} · ${route.prayer.name} (${madhhabName(route.madhhab)})` : 'Prayer Guide');
  useEffect(() => {
    if (route) saveProgress(route.madhhab, route.prayer.id, route.n);
  }, [route?.madhhab, route?.prayer.id, route?.n]); // eslint-disable-line react-hooks/exhaustive-deps
  const sections = useMemo(() => (route ? prayerSections(route.steps, route.prayer) : []), [route?.steps, route?.prayer]); // eslint-disable-line react-hooks/exhaustive-deps

  useTapOnChange(route?.n);
  if (!route) return <Navigate replace to="/guide" />;
  const { madhhab, prayer, steps, n, step } = route;
  const total = steps.length;
  const marked = isBookmarked(madhhab, prayer.id, step.uid);
  const recs = stepRecitations(step, prefs.surahChoice);
  const prevPose = n > 1 ? steps[n - 2].pose : null;
  const moves = prevPose && prevPose !== step.pose;
  const shortNotes = step.contextNotes.filter((c) => c.length < 80);
  const longNotes = step.contextNotes.filter((c) => c.length >= 80);

  return (
    <div className="container guide">
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link to="/guide">Prayer guide</Link> <span aria-hidden="true">›</span>{' '}
        <Link to={`/guide/${prayer.id}`}>
          {prayer.name} · {madhhabName(madhhab)}
        </Link>
      </nav>

      <SectionProgress sections={sections} n={n} total={total} />
      <StepStrip steps={steps} n={n} prayerId={prayer.id} />

      <article className="step" aria-labelledby="page-title" ref={swipeRef}>
        <div className="step-fig">
          <figure>
            <Figure pose={step.pose} size="lg" from={prevPose} replay={replay} label={`${step.title}: ${poseLabel(step.pose)}`} />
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
            <p className="step-ar" lang="ar" dir="rtl">
              {step.arabicName}
            </p>
            <h1 id="page-title" tabIndex={-1}>
              {step.title}
            </h1>
            <div className="step-meta">
              <ReviewNote statuses={[step.reviewStatus]} />
              <button
                type="button"
                className="icon-btn bookmark-btn"
                aria-pressed={marked}
                aria-label={marked ? 'Remove bookmark' : 'Bookmark this step'}
                title={marked ? 'Remove bookmark' : 'Bookmark this step'}
                onClick={() => announce(toggleBookmark(madhhab, prayer.id, step.uid) ? 'Step bookmarked' : 'Bookmark removed')}
              >
                <Icon name={marked ? 'bookmarkFilled' : 'bookmark'} />
              </button>
            </div>
          </header>

          {step.notPractised && (
            <div className="callout">
              <Icon name="info" />
              <p>Not part of obligatory prayers in the {madhhabName(madhhab)} school. It is shown so you understand what others may be doing.</p>
            </div>
          )}

          <section aria-labelledby="do-h" className="step-block">
            <h2 id="do-h" className="block-h">
              What to do
            </h2>
            <ol className="movement">
              {step.movement.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ol>
            {shortNotes.map((c) => (
              <p key={c} className="context-note">
                <Icon name="info" /> {c}
              </p>
            ))}
          </section>

          {recs.length > 0 && (
            <section aria-labelledby="say-h" className="step-block">
              <h2 id="say-h" className="block-h">
                What to say
              </h2>
              {step.surahChoice && <SurahPicker />}
              {recs.map((id) => (
                <RecitationCard key={id} id={id} headingLevel={3} memorise={false} compact />
              ))}
            </section>
          )}

          <div className="step-more">
            <details className="disclosure">
              <summary>
                Why might I see someone doing this differently? <Icon name="chevron" />
              </summary>
              <div className="disclosure-body">
                <p>{step.differently}</p>
                <p className="fine">These differences generally do not invalidate the prayer. They represent recognised interpretations of the Islamic sources.</p>
              </div>
            </details>
            <details className="disclosure">
              <summary>
                Rulings and notes <Icon name="chevron" />
              </summary>
              <div className="disclosure-body">
                <RulingList rulings={step.rulings} madhhab={madhhab} status={step.reviewStatus} />
                {[...longNotes, ...(step.notes || [])].length > 0 && (
                  <ul className="notes">
                    {[...longNotes, ...(step.notes || [])].map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                )}
                <SourceStatus item={step} />
              </div>
            </details>
          </div>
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
        <Link className="btn btn-ghost prayer-mode-btn" to={stepHref('pray', prayer.id, n)} aria-label="Prayer Mode" title="Prayer Mode">
          <Icon name="expand" /> <span className="pm-label">Prayer Mode</span>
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
      <p className="fine swipe-hint">Swipe left or right to move between steps.</p>
    </div>
  );
}

export function GuideDone() {
  const { prayerId } = useParams();
  const { prefs } = usePrefs();
  const prayer = PRAYER_BY_ID[prayerId];
  useTitle('Well done');
  useMarkSeen('guideDone');
  if (!prayer?.available || !prefs.madhhab) return <Navigate replace to="/guide" />;
  return (
    <div className="container narrow done">
      <PageHead title="You have reached the end" lede={`You have walked through ${prayer.name} according to the ${madhhabName(prefs.madhhab)} school.`} />
      <p>Take your time. Repeating the practice a few times, and praying alongside others at your local mosque, is the best way to learn. When something is unclear, ask a qualified teacher.</p>
      <div className="hero-actions">
        <Link className="btn btn-secondary" to={stepHref('guide', prayer.id, 1)}>
          Practise again
        </Link>
        <Link className="btn btn-ghost" to="/guide">
          Choose another prayer
        </Link>
      </div>
      <NextStep to="/practise" title="Practise and memorise" text="Short exercises to help the positions and recitations settle in your memory." />
    </div>
  );
}
