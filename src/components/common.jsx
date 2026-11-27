import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { Icon } from './Icon.jsx';
import { usePrefs } from '../state/prefs.jsx';
import { useUI } from '../state/ui.jsx';
import { REVIEW_LABELS, RULING_CATEGORIES, SOURCE_LABELS, sourceStatusOf } from '../data/review.js';
import { SOURCES } from '../data/sources.js';
import { RECITATIONS } from '../data/recitations.js';
import { MADHHABS, MADHHAB_BY_ID } from '../data/madhhabs.js';

export const madhhabName = (id) => MADHHAB_BY_ID[id]?.name ?? '';

export function PageHead({ title, lede, eyebrow }) {
  return (
    <header className="page-head">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1 id="page-title" tabIndex={-1}>
        {title}
      </h1>
      {lede && <p className="lede">{lede}</p>}
    </header>
  );
}

export function ReviewBadge({ status = 'awaiting-review' }) {
  const reviewed = status === 'reviewed';
  return (
    <span className={`badge ${reviewed ? 'badge-reviewed' : 'badge-awaiting'}`}>
      <Icon name={reviewed ? 'check' : 'info'} />
      {REVIEW_LABELS[status] || REVIEW_LABELS['awaiting-review']}
    </span>
  );
}

export function RulingList({ rulings = [], madhhab, status }) {
  if (!rulings.length) return null;
  const awaiting = status !== 'reviewed';
  return (
    <section className="rulings" aria-labelledby="rulings-h">
      <h3 id="rulings-h" className="eyebrow">
        {awaiting ? 'Provisional classification' : 'Classification'} · {madhhabName(madhhab)}
      </h3>
      <ul className="ruling-list">
        {rulings.map((r) => (
          <li key={r.part} className={`ruling ruling-${r.category}`}>
            <span className="ruling-part">{r.part}</span>
            <span className="ruling-tag">
              <span className="ruling-dot" aria-hidden="true" />
              {r.term}
              <span className="sr-only"> — {RULING_CATEGORIES[r.category]?.label}</span>
            </span>
          </li>
        ))}
      </ul>
      {awaiting && <p className="fine">Not yet presented as a definite ruling. Please confirm with a qualified teacher.</p>}
    </section>
  );
}

export function SourceBadge({ status = 'awaiting-source' }) {
  const checked = status === 'source-checked';
  return (
    <span className={`badge ${checked ? 'badge-checked' : 'badge-awaiting'}`}>
      <Icon name={checked ? 'check' : 'info'} />
      {SOURCE_LABELS[status] || SOURCE_LABELS['awaiting-source']}
    </span>
  );
}

/** Both checks, side by side. Source verification and scholarly review are different things. */
export function StatusBadges({ sourceStatus, reviewStatus }) {
  return (
    <span className="status-badges">
      <SourceBadge status={sourceStatus} />
      <ReviewBadge status={reviewStatus} />
    </span>
  );
}

/**
 * Source panel for a ruling. A book is listed only if the ruling was actually
 * checked against it (`verifiedSources`). Manuals it is still waiting to be checked
 * against (`checkAgainst`) are never shown as sources.
 */
export function SourceStatus({ item, heading = 'Source' }) {
  const status = sourceStatusOf(item);
  const verified = item?.verifiedSources || [];
  return (
    <details className="disclosure disclosure-quiet">
      <summary>
        {heading} <SourceBadge status={status} />
        <Icon name="chevron" />
      </summary>
      {verified.length ? (
        <ul className="source-list">
          {verified.map((v) => {
            const s = SOURCES[v.source];
            if (!s) return null;
            return (
              <li key={v.source + (v.locator || '')}>
                <span className="source-title">{s.title}</span>
                {s.author && ` — ${s.author}`}
                <span className="source-meta">
                  {v.locator || 'Section not recorded'}
                  {v.checkedOn && ` · checked ${v.checkedOn}`}
                </span>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="fine source-pending">
          This has not yet been checked against the school’s own manuals, so no book is listed as its source. It will be checked once those manuals are provided. Separately, it is also awaiting scholarly review.
        </p>
      )}
    </details>
  );
}

/** "The Four Imams, Malik ibn Anas, ‘Malik’s youth and studies’, section from p. 3" */
export function bookRefText(ref) {
  const page = typeof ref.from === 'number' ? `section begins p. ${ref.from}` : `p. ${ref.from}`;
  return `${ref.part} · “${ref.section}” · ${page}`;
}

/** One item from the book: either its exact words or our summary, clearly marked. */
export function BookItem({ item }) {
  const quote = item.kind === 'quote';
  return (
    <li className={`book-item ${quote ? 'is-quote' : 'is-summary'}`}>
      <span className="book-kind">{quote ? 'From the book' : 'Our summary'}</span>
      {quote ? <blockquote className="book-quote">“{item.text}”</blockquote> : <p className="book-summary">{item.text}</p>}
      {item.note && <p className="fine book-note">{item.note}</p>}
      <p className="fine book-ref">
        <span className="sr-only">Reference: </span>
        <cite>The Four Imams</cite> · {bookRefText(item.ref)}
      </p>
    </li>
  );
}

// ── Audio: one shared player; plays only on request, at a slow rate ──
const player = typeof Audio !== 'undefined' ? new Audio() : null;
let currentId = null;
const audioListeners = new Set();
const notify = () => audioListeners.forEach((fn) => fn());
player?.addEventListener('pause', notify);
player?.addEventListener('play', notify);

export function AudioButton({ id, src }) {
  const { announce } = useUI();
  const [, force] = useState(0);
  useEffect(() => {
    const fn = () => force((n) => n + 1);
    audioListeners.add(fn);
    return () => audioListeners.delete(fn);
  }, []);

  if (!src) {
    return (
      <button type="button" className="btn btn-small btn-ghost audio-btn" disabled title="A verified slow recording has not been added yet">
        <Icon name="audioOff" />
        <span>Audio coming after review</span>
      </button>
    );
  }
  const playing = currentId === id && !player.paused;
  const toggle = () => {
    if (playing) return player.pause();
    currentId = id;
    player.src = src;
    player.playbackRate = 0.75;
    player.play().catch(() => announce('Audio could not be played'));
  };
  return (
    <button type="button" className="btn btn-small btn-ghost audio-btn" aria-pressed={playing} onClick={toggle}>
      <Icon name={playing ? 'pause' : 'play'} />
      <span>{playing ? 'Pause' : 'Play slowly'}</span>
    </button>
  );
}

/** A Qur’an passage is identified by surah. Any other wording is shown as awaiting source verification until checked. */
function RecSource({ rec }) {
  const verified = rec.verifiedSources || [];
  return (
    <p className="fine rec-ref">
      {rec.quranRef && (
        <>
          <span className="label">Qur’an:</span> {rec.quranRef}
        </>
      )}
      {verified.length > 0 &&
        verified.map((v) => (
          <span key={v.source}>
            {' '}
            <span className="label">Source:</span> {SOURCES[v.source]?.title}
            {v.locator ? `, ${v.locator}` : ''}
          </span>
        ))}
      {!rec.quranRef && !verified.length && <SourceBadge />}
    </p>
  );
}

function Line({ l, prefs }) {
  return (
    <>
      <p className="arabic" lang="ar" dir="rtl">
        {l.ar}
      </p>
      {prefs.showTransliteration && (
        <p className="translit">
          <span className="sr-only">Transliteration: </span>
          {l.tr}
        </p>
      )}
    </>
  );
}

/**
 * A recitation: Arabic, optional transliteration and meaning, audio and source.
 * "Memorise" mode hides the Arabic so the learner can test their recall line by line.
 */
export function RecitationCard({ id, headingLevel = 3, memorise = true, compact = false }) {
  const { prefs, setRecitationStatus } = usePrefs();
  const { announce } = useUI();
  const [mode, setMode] = useState('read');
  const [shown, setShown] = useState(() => new Set());
  const rec = RECITATIONS[id];
  if (!rec) return null;
  const H = `h${headingLevel}`;
  const status = prefs.recitationStatus[id];
  const canMemorise = memorise && rec.lines;
  const allShown = rec.lines && shown.size === rec.lines.length;

  const switchMode = (m) => {
    setMode(m);
    setShown(new Set());
  };
  const reveal = (i) => setShown((s) => new Set(s).add(i));
  const mark = (st) => {
    setRecitationStatus(id, st);
    announce(st === 'learned' ? `${rec.title} marked as learned` : `${rec.title} marked as still learning`);
    switchMode('read');
  };

  return (
    <article className={`rec-card${mode === 'memorise' ? ' is-memorising' : ''}`} aria-labelledby={`rec-${id}`}>
      <header className="rec-head">
        <H id={`rec-${id}`} className="rec-title">
          {rec.title}
          {status === 'learned' && (
            <span className="learned-tag">
              <Icon name="check" /> Learned
            </span>
          )}
          {status === 'learning' && <span className="learning-tag">Still learning</span>}
        </H>
        {rec.repeat && <span className="rec-repeat">{rec.repeat}</span>}
      </header>

      {canMemorise && (
        <div className="mode-switch" role="group" aria-label={`How to show ${rec.title}`}>
          <button type="button" aria-pressed={mode === 'read'} onClick={() => switchMode('read')}>
            Read
          </button>
          <button type="button" aria-pressed={mode === 'memorise'} onClick={() => switchMode('memorise')}>
            Memorise
          </button>
        </div>
      )}

      {!rec.lines ? (
        <div className="withheld">
          <ReviewBadge />
          <p>{rec.placeholder}</p>
        </div>
      ) : mode === 'read' ? (
        <ol className="rec-lines">
          {rec.lines.map((l) => (
            <li className="rec-line" key={l.ar}>
              <Line l={l} prefs={prefs} />
              {prefs.showTranslation && (
                <p className="meaning">
                  <span className="sr-only">Meaning: </span>
                  {l.en}
                </p>
              )}
            </li>
          ))}
        </ol>
      ) : (
        <>
          <p className="fine memorise-help">Try to recite each line from memory, then reveal it to check.</p>
          <ol className="rec-lines">
            {rec.lines.map((l, i) => (
              <li className="rec-line" key={l.ar}>
                <p className="meaning memorise-prompt">
                  <span className="line-no">Line {i + 1}</span> {l.en}
                </p>
                {shown.has(i) ? (
                  <div className="revealed">
                    <Line l={l} prefs={prefs} />
                  </div>
                ) : (
                  <button type="button" className="reveal-btn" onClick={() => reveal(i)}>
                    Reveal line {i + 1}
                  </button>
                )}
              </li>
            ))}
          </ol>
          <div className="memorise-foot" aria-live="polite">
            {allShown ? (
              <>
                <p className="memorise-q">How did it go?</p>
                <div className="hero-actions">
                  <button type="button" className="btn btn-primary btn-small" onClick={() => mark('learned')}>
                    <Icon name="check" /> I knew it
                  </button>
                  <button type="button" className="btn btn-secondary btn-small" onClick={() => mark('learning')}>
                    Still learning
                  </button>
                </div>
              </>
            ) : (
              <button type="button" className="btn btn-ghost btn-small" onClick={() => setShown(new Set(rec.lines.map((_, i) => i)))}>
                Reveal all
              </button>
            )}
          </div>
        </>
      )}

      <footer className="rec-foot">
        {rec.lines && <AudioButton id={id} src={rec.audio} />}
        {compact ? (
          <details className="rec-more">
            <summary>
              Source{rec.note ? ' and notes' : ''} <Icon name="chevron" />
            </summary>
            {rec.note && <p className="fine">{rec.note}</p>}
            <RecSource rec={rec} />
          </details>
        ) : (
          <>
            {rec.note && <p className="fine">{rec.note}</p>}
            <RecSource rec={rec} />
          </>
        )}
      </footer>
    </article>
  );
}

export const NOT_SURE_TEXT =
  'You do not need to choose based on which practice appears easiest. Consider asking your local imam or following the school taught by a trusted teacher or local community.';

/** Four large selection cards plus "I’m not sure yet". */
export function MadhhabChooser({ compact = false, labelledBy, onChosen, showFeedback = true }) {
  const { prefs, chooseMadhhab, chooseNotSure } = usePrefs();
  const { announce } = useUI();
  const { madhhab, notSure } = prefs;

  const pick = (id) => {
    chooseMadhhab(id);
    announce(`${madhhabName(id)} prayer guide selected`);
    onChosen?.(id);
  };

  return (
    <>
      <div className={`chooser${compact ? ' chooser-compact' : ''}`} role="group" {...(labelledBy ? { 'aria-labelledby': labelledBy } : { 'aria-label': 'Choose a madhhab' })}>
        {MADHHABS.map((m) => (
          <button key={m.id} type="button" className={`choice-card${madhhab === m.id ? ' is-selected' : ''}`} aria-pressed={madhhab === m.id} onClick={() => pick(m.id)}>
            <span className="choice-ar" lang="ar" dir="rtl" aria-hidden="true">
              {m.arabic}
            </span>
            <span className="choice-name">{m.name}</span>
            {!compact && <span className="choice-sub">{m.summary}</span>}
            <span className="choice-check" aria-hidden="true">
              <Icon name="check" />
            </span>
          </button>
        ))}
        <button type="button" className={`choice-card choice-unsure${notSure && !madhhab ? ' is-selected' : ''}`} aria-pressed={notSure && !madhhab} onClick={chooseNotSure}>
          <span className="choice-name">I’m not sure yet</span>
          {!compact && <span className="choice-sub">That’s completely fine.</span>}
        </button>
      </div>
      <div className="chooser-feedback" aria-live="polite">
        {madhhab && showFeedback && (
          <div className="callout callout-ok">
            <p>
              <strong>{madhhabName(madhhab)} guide selected.</strong> You can change this at any time from the menu.
            </p>
            <Link className="btn btn-primary" to="/guide">
              Start the Prayer Guide <Icon name="next" />
            </Link>
          </div>
        )}
        {!madhhab && notSure && (
          <div className="callout">
            <div>
              <p>{NOT_SURE_TEXT}</p>
              <p className="fine">You can still explore the comparison and the recitations while you decide.</p>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export function Disclaimer({ compact = false }) {
  return (
    <aside className={`disclaimer${compact ? ' disclaimer-compact' : ''}`} aria-label="About this content">
      <Icon name="info" />
      <p>
        <strong>An educational guide, not a replacement for a teacher.</strong> The Imams’ lives and legal methods are based on Muhammad Abu Zahra’s <cite>The Four Imams</cite> (trans. Aisha Bewley, Dar Al-Taqwa, 1999). The prayer rulings are <em>awaiting source verification</em> against each school’s manuals and <em>awaiting scholarly review</em>, so they should not be taken as definite rulings. Please learn with a qualified teacher where you can. <Link to="/sources">See sources</Link></p>
    </aside>
  );
}

/** The single suggested next step at the end of a page, so the site reads as one path. */
export function NextStep({ to, title, text, eyebrow = 'Next step', onClick }) {
  return (
    <Link className="next-step" to={to} onClick={onClick}>
      <span>
        <span className="eyebrow">{eyebrow}</span>
        <span className="next-title">{title}</span>
        {text && <span className="next-text">{text}</span>}
      </span>
      <span className="next-arrow" aria-hidden="true">
        <Icon name="next" />
      </span>
    </Link>
  );
}

/**
 * One quiet line per page saying what its content is still waiting for, instead of a
 * badge on every item. Source verification and scholarly review are listed separately.
 * Renders nothing once every item on the page has passed both.
 */
export function ReviewNote({ statuses = ['awaiting-review'], sourceStatuses = ['awaiting-source'] }) {
  const needsReview = !statuses.every((st) => st === 'reviewed');
  const needsSource = !sourceStatuses.every((st) => st === 'source-checked');
  if (!needsReview && !needsSource) return null;
  return (
    <p className="review-note">
      <Icon name="info" />
      <span>
        {[needsSource && 'Awaiting source verification', needsReview && 'Awaiting scholarly review'].filter(Boolean).join(' · ')}
        {' — please check with a qualified teacher.'}
      </span>
    </p>
  );
}
