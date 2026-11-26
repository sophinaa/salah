import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { Icon } from '../components/Icon.jsx';
import { Figure } from '../components/Figure.jsx';
import { PageHead, ReviewBadge, MadhhabChooser, madhhabName } from '../components/common.jsx';
import { RECITATIONS } from '../data/recitations.js';
import { usePrefs } from '../state/prefs.jsx';
import { useUI } from '../state/ui.jsx';
import { useTitle } from '../hooks.js';
import { shuffle, orderItems, poseQuestions, recitationQuestions, differenceQuestions } from '../practice/questions.js';

const GAMES = [
  { id: 'order', title: 'Put the positions in order', blurb: 'Arrange the positions of the prayer in the right sequence.', needsSchool: true },
  { id: 'pose', title: 'Name the position', blurb: 'Look at the figure and choose the position it shows.', needsSchool: false },
  { id: 'recite', title: 'Where is this recited?', blurb: 'Read a recitation and choose where in the prayer it is said.', needsSchool: true },
  { id: 'differences', title: 'Know the differences', blurb: 'Match a practice to the school it describes.', needsSchool: false },
];

// ── Multiple-choice round (used by three games) ──────────
function QuizRound({ game, questions, renderPrompt, renderExplain, onRestart }) {
  const { saveQuizScore } = usePrefs();
  const { announce } = useUI();
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const nextRef = useRef(null);
  const done = i >= questions.length;
  const q = questions[i];

  useEffect(() => {
    if (picked) nextRef.current?.focus();
  }, [picked]);
  useEffect(() => {
    if (done && questions.length) saveQuizScore(game, score, questions.length);
  }, [done]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!questions.length) return <p className="hint">There are not enough questions for this school yet.</p>;
  if (done) return <Result score={score} total={questions.length} onRestart={onRestart} />;

  const answer = (id) => {
    if (picked) return;
    setPicked(id);
    const right = id === q.correct;
    if (right) setScore((s) => s + 1);
    announce(right ? 'Correct' : 'Not quite');
  };

  return (
    <div className="quiz">
      <QuizProgress i={i} total={questions.length} score={score} />
      <div className="quiz-prompt">{renderPrompt(q)}</div>
      <div className="quiz-options" role="group" aria-label="Answers">
        {q.options.map((o) => {
          const state = !picked ? '' : o.id === q.correct ? ' is-correct' : o.id === picked ? ' is-wrong' : ' is-dim';
          return (
            <button key={o.id} type="button" className={`quiz-option${state}`} onClick={() => answer(o.id)} aria-disabled={!!picked}>
              <span>{o.label}</span>
              {picked && o.id === q.correct && <Icon name="check" />}
            </button>
          );
        })}
      </div>
      {picked && (
        <div className={`quiz-feedback ${picked === q.correct ? 'ok' : 'retry'}`}>
          <p className="quiz-verdict">{picked === q.correct ? 'Correct — well done.' : 'Not quite. The answer is highlighted above.'}</p>
          {renderExplain?.(q)}
          <button
            ref={nextRef}
            type="button"
            className="btn btn-primary"
            onClick={() => {
              setPicked(null);
              setI((n) => n + 1);
            }}
          >
            {i + 1 < questions.length ? 'Next question' : 'See my result'} <Icon name="next" />
          </button>
        </div>
      )}
    </div>
  );
}

function QuizProgress({ i, total, score }) {
  return (
    <div className="quiz-progress">
      <span>
        Question {i + 1} of {total}
      </span>
      <span className="quiz-dots" aria-hidden="true">
        {Array.from({ length: total }, (_, n) => (
          <span key={n} className={n < i ? 'done' : n === i ? 'now' : ''} />
        ))}
      </span>
      <span>Score: {score}</span>
    </div>
  );
}

function Result({ score, total, onRestart }) {
  const ref = useRef(null);
  useEffect(() => ref.current?.focus(), []);
  const all = score === total;
  return (
    <div className="quiz-result">
      <p className="result-score" ref={ref} tabIndex={-1}>
        {score} <span>of {total}</span>
      </p>
      <p>{all ? 'Excellent — every answer correct.' : score >= total / 2 ? 'Good progress. Another round will help it settle.' : 'Every attempt helps. Take another look at the guide and try again.'}</p>
      <div className="hero-actions">
        <button type="button" className="btn btn-primary" onClick={onRestart}>
          Play again
        </button>
        <Link className="btn btn-secondary" to="/practise">
          Choose another game
        </Link>
      </div>
    </div>
  );
}

// ── Ordering game ───────────────────────────────────────
function OrderGame({ madhhab, onRestart }) {
  const { saveQuizScore } = usePrefs();
  const { announce } = useUI();
  const truth = useMemo(() => orderItems(madhhab), [madhhab]);
  const [pool, setPool] = useState(() => shuffle(truth));
  const [placed, setPlaced] = useState([]);
  const [checked, setChecked] = useState(false);

  const place = (item) => {
    setPool((p) => p.filter((x) => x.id !== item.id));
    setPlaced((p) => [...p, item]);
  };
  const unplace = (item) => {
    if (checked) return;
    setPlaced((p) => p.filter((x) => x.id !== item.id));
    setPool((p) => [...p, item]);
  };
  const correctCount = placed.filter((x, n) => x.id === truth[n].id).length;
  const check = () => {
    setChecked(true);
    saveQuizScore('order', correctCount, truth.length);
    announce(`${correctCount} of ${truth.length} in the right place`);
  };

  return (
    <div className="order-game">
      <p className="fine">
        Tap the positions in the order they happen in a two-rak‘ah prayer, following the {madhhabName(madhhab)} guide. Tap a placed position to take it back.
      </p>
      <h3 className="eyebrow">Your order</h3>
      <ol className="order-slots">
        {truth.map((_, n) => {
          const item = placed[n];
          const state = checked && item ? (item.id === truth[n].id ? ' is-correct' : ' is-wrong') : '';
          return (
            <li key={n} className={`order-slot${item ? ' filled' : ''}${state}`}>
              <span className="slot-no">{n + 1}</span>
              {item ? (
                <button type="button" className="order-card" onClick={() => unplace(item)} disabled={checked} aria-label={`${item.title}, position ${n + 1}. Tap to remove.`}>
                  <Figure pose={item.pose} size="xs" animate={false} decorative />
                  <span>{item.title}</span>
                </button>
              ) : (
                <span className="slot-empty">Empty</span>
              )}
              {checked && item && item.id !== truth[n].id && <span className="slot-fix">Should be: {truth[n].title}</span>}
            </li>
          );
        })}
      </ol>
      {pool.length > 0 && (
        <>
          <h3 className="eyebrow">Positions to place</h3>
          <div className="order-pool">
            {pool.map((item) => (
              <button key={item.id} type="button" className="order-card" onClick={() => place(item)}>
                <Figure pose={item.pose} size="xs" animate={false} decorative />
                <span>{item.title}</span>
              </button>
            ))}
          </div>
        </>
      )}
      <div className="hero-actions" aria-live="polite">
        {!checked && pool.length === 0 && (
          <button type="button" className="btn btn-primary" onClick={check}>
            Check my order
          </button>
        )}
        {!checked && placed.length > 0 && (
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => {
              setPool(shuffle(truth));
              setPlaced([]);
            }}
          >
            Start over
          </button>
        )}
        {checked && (
          <>
            <p className="quiz-verdict">
              {correctCount === truth.length ? 'Every position in the right place — well done.' : `${correctCount} of ${truth.length} in the right place.`}
            </p>
            <button type="button" className="btn btn-primary" onClick={onRestart}>
              Play again
            </button>
            <Link className="btn btn-secondary" to="/guide/practice/1">
              Review the guide
            </Link>
          </>
        )}
      </div>
    </div>
  );
}

// ── Page ────────────────────────────────────────────────
function Game({ id, madhhab }) {
  const [round, setRound] = useState(0);
  const restart = () => setRound((r) => r + 1);
  const questions = useMemo(() => {
    if (id === 'pose') return poseQuestions();
    if (id === 'recite') return recitationQuestions(madhhab);
    if (id === 'differences') return differenceQuestions();
    return null;
  }, [id, madhhab, round]); // eslint-disable-line react-hooks/exhaustive-deps

  if (id === 'order') return <OrderGame key={round} madhhab={madhhab} onRestart={restart} />;
  if (id === 'pose')
    return (
      <QuizRound
        key={round}
        game="pose"
        questions={questions}
        onRestart={restart}
        renderPrompt={(q) => (
          <>
            <p className="quiz-q">Which position does this figure show?</p>
            <div className="quiz-figure">
              <Figure pose={q.pose} size="lg" decorative />
            </div>
          </>
        )}
      />
    );
  if (id === 'recite')
    return (
      <QuizRound
        key={round}
        game="recite"
        questions={questions}
        onRestart={restart}
        renderPrompt={(q) => (
          <>
            <p className="quiz-q">
              In the {madhhabName(madhhab)} guide, where is this said?
            </p>
            <p className="arabic quiz-arabic" lang="ar" dir="rtl">
              {q.recitation.lines[0].ar}
              {q.recitation.lines.length > 1 && ' …'}
            </p>
            <p className="translit">{q.recitation.lines[0].tr}{q.recitation.lines.length > 1 && ' …'}</p>
          </>
        )}
        renderExplain={(q) => (
          <p>
            <strong>{q.recitation.title}</strong> — “{q.recitation.lines[0].en}”
          </p>
        )}
      />
    );
  return (
    <QuizRound
      key={round}
      game="differences"
      questions={questions}
      onRestart={restart}
      renderPrompt={(q) => (
        <>
          <p className="quiz-q">{q.topic.title}: which school is described?</p>
          <blockquote className="quiz-quote">{q.text}</blockquote>
        </>
      )}
      renderExplain={(q) => (
        <p>
          <Link to={`/compare?topic=${q.topic.id}`}>See all four schools on this topic</Link>. Remember, these differences generally do not invalidate the prayer.
        </p>
      )}
    />
  );
}

export default function Practise() {
  const [params, setParams] = useSearchParams();
  const { prefs } = usePrefs();
  const gameId = params.get('game');
  const game = GAMES.find((g) => g.id === gameId);
  useTitle(game ? `Practise: ${game.title}` : 'Practise');

  const learned = Object.values(prefs.recitationStatus).filter((s) => s === 'learned').length;
  const totalRecs = Object.values(RECITATIONS).filter((r) => r.lines).length;

  if (!game) {
    return (
      <div className="container">
        <PageHead title="Practise" lede="Short, gentle exercises to help the prayer settle in your memory. There are no timers, and your progress stays on this device." />
        <div className="practice-stats">
          <div>
            <span className="stat-num">{learned}</span>
            <span className="stat-label">of {totalRecs} recitations marked as learned</span>
            <Link to="/recitations">Memorise recitations</Link>
          </div>
          {GAMES.map((g) =>
            prefs.quizBest[g.id] ? (
              <div key={g.id}>
                <span className="stat-num">
                  {prefs.quizBest[g.id].score}/{prefs.quizBest[g.id].total}
                </span>
                <span className="stat-label">best in “{g.title}”</span>
              </div>
            ) : null
          )}
        </div>
        <ul className="game-grid">
          {GAMES.map((g) => (
            <li key={g.id}>
              <button type="button" className="card game-card" onClick={() => setParams({ game: g.id })}>
                <span className="game-art" aria-hidden="true">
                  <Figure pose={{ order: 'ruku', pose: 'sujud', recite: 'iftirash', differences: 'takbir' }[g.id]} size="sm" animate={false} decorative />
                </span>
                <span className="h3">{g.title}</span>
                <span className="game-blurb">{g.blurb}</span>
                {g.needsSchool && <span className="fine">Uses your chosen school{prefs.madhhab ? `: ${madhhabName(prefs.madhhab)}` : ''}</span>}
              </button>
            </li>
          ))}
        </ul>
        <p className="fine">
          <Icon name="info" /> Questions are drawn only from content already in this guide, which is <em>awaiting scholarly review</em>.
        </p>
      </div>
    );
  }

  return (
    <div className="container narrow">
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link to="/practise">Practise</Link> <span aria-hidden="true">›</span> <span>{game.title}</span>
      </nav>
      <PageHead title={game.title} />
      {game.needsSchool && !prefs.madhhab ? (
        <section className="choose-section" aria-labelledby="choose-h">
          <h2 id="choose-h">This exercise follows one school</h2>
          <p>Choose the school whose prayer you are learning, so the answers stay consistent with it.</p>
          <MadhhabChooser compact labelledBy="choose-h" showFeedback={false} />
        </section>
      ) : (
        <div className="panel game-panel">
          <div className="panel-head">
            <span />
            <ReviewBadge />
          </div>
          <Game id={game.id} madhhab={prefs.madhhab} />
        </div>
      )}
    </div>
  );
}
