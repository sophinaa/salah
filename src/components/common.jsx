import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { Icon } from './Icon.jsx';
import { usePrefs } from '../state/prefs.jsx';
import { useUI } from '../state/ui.jsx';
import { REVIEW_LABELS, RULING_CATEGORIES } from '../data/review.js';
import { SOURCES, LOCATOR_PENDING } from '../data/sources.js';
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

export function SourceList({ ids = [], heading = 'Sources' }) {
  if (!ids.length) return null;
  return (
    <details className="disclosure disclosure-quiet">
      <summary>
        {heading} <span className="count">{ids.length}</span>
        <Icon name="chevron" />
      </summary>
      <ul className="source-list">
        {ids.map((id) => {
          const s = SOURCES[id];
          if (!s) return null;
          return (
            <li key={id}>
              <span className="source-title">{s.title}</span>
              {s.author && ` — ${s.author}`}
              <span className="source-meta">
                {s.kind} · {LOCATOR_PENDING}
              </span>
            </li>
          );
        })}
      </ul>
    </details>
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

const refText = (refs = []) =>
  refs
    .map((r) => SOURCES[r.source] && `${SOURCES[r.source].title}${r.locator ? `, ${r.locator}` : ''}`)
    .filter(Boolean)
    .join('; ');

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
        {(rec.note || rec.refs?.length > 0) &&
          (compact ? (
            <details className="rec-more">
              <summary>
                Source{rec.note ? ' and notes' : ''} <Icon name="chevron" />
              </summary>
              {rec.note && <p className="fine">{rec.note}</p>}
              {rec.refs?.length > 0 && <p className="fine rec-ref">{refText(rec.refs)}</p>}
            </details>
          ) : (
            <>
              {rec.note && <p className="fine">{rec.note}</p>}
              {rec.refs?.length > 0 && (
                <p className="fine rec-ref">
                  <span className="label">Source:</span> {refText(rec.refs)}
                </p>
              )}
            </>
          ))}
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
        <strong>An educational guide, not a replacement for a teacher.</strong> All religious content on this site is <em>awaiting scholarly review</em> and should not be taken as a definite ruling. Please learn with a qualified teacher where you can.
      </p>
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
 * One quiet line per page saying its content awaits scholarly review — instead of a
 * badge on every item. Renders nothing once every item on the page is reviewed.
 */
export function ReviewNote({ statuses = ['awaiting-review'] }) {
  if (statuses.every((st) => st === 'reviewed')) return null;
  return (
    <p className="review-note">
      <Icon name="info" /> Awaiting scholarly review — please check with a qualified teacher.
    </p>
  );
}
