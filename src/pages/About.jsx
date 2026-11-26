import { REVIEWERS } from '../data/reviewers.js';
import { PageHead, ReviewBadge, Disclaimer, madhhabName } from '../components/common.jsx';
import { useTitle } from '../hooks.js';

export default function About() {
  useTitle('About');
  return (
    <div className="container narrow">
      <PageHead title="About this guide" lede="Pray With Understanding is a calm, beginner-friendly introduction to salah, written especially with reverts and new learners in mind." />
      <Disclaimer />
      <section className="section prose">
        <h2>Our approach</h2>
        <ul>
          <li>We present all four Sunni schools respectfully, and do not suggest that one is more correct than another.</li>
          <li>We encourage you to learn and practise <strong>one</strong> school consistently — usually the one taught by your family, local mosque or a trusted teacher — rather than combining whichever rulings seem easiest.</li>
          <li>Each school’s prayer guide is stored in its own data file, so rulings from different schools are never mixed in one guide.</li>
          <li>Accuracy matters more than features. Anything not yet checked by a qualified scholar is labelled <em>“Awaiting scholarly review”</em> and is not presented as a definite ruling.</li>
        </ul>
        <h2>Privacy</h2>
        <p>There is no login. Your chosen madhhab, reading settings and bookmarks are saved only in this browser on this device.</p>
      </section>
      <section className="section" aria-labelledby="rev-h">
        <h2 id="rev-h">Content reviewed by</h2>
        <p>Each school’s content will be reviewed by a qualified teacher of that school before it is presented as reviewed.</p>
        <ul className="reviewer-list">
          {REVIEWERS.map((r) => (
            <li key={r.id} className="card reviewer">
              <p className="eyebrow">{r.school === 'shared' ? r.role : `${madhhabName(r.school)} content`}</p>
              <p className="reviewer-name">{r.name || 'Reviewer to be confirmed'}</p>
              {r.credentials && <p className="muted">{r.credentials}</p>}
              <ReviewBadge status={r.status === 'confirmed' ? 'reviewed' : 'awaiting-review'} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
