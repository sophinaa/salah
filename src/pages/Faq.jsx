import { Link, useSearchParams } from 'react-router';
import { FAQ } from '../data/faq.js';
import { Icon } from '../components/Icon.jsx';
import { PageHead, ReviewNote } from '../components/common.jsx';
import { useTitle } from '../hooks.js';

// Data files store links as "#/compare?…" (hash style); convert to router paths.
const toPath = (href) => href.replace(/^#/, '');

export default function Faq() {
  const [params] = useSearchParams();
  const open = params.get('q');
  useTitle('Frequently Asked Questions');
  return (
    <div className="container narrow">
      <PageHead title="Frequently asked questions" lede="Short, gentle answers to common questions. For anything personal or detailed, please speak to a qualified teacher." />
      <ReviewNote statuses={FAQ.map((f) => f.reviewStatus)} />
      <div className="faq">
        {FAQ.map((f) => (
          <details key={f.id} className="disclosure faq-item" id={`faq-${f.id}`} open={open === f.id || undefined}>
            <summary>
              <span>{f.q}</span>
              <Icon name="chevron" />
            </summary>
            <div className="disclosure-body">
              {f.a.map((p) => <p key={p}>{p}</p>)}
              {f.links && (
                <p>
                  {f.links.map((l) => (
                    <Link key={l.href} to={toPath(l.href)}>{l.label} <Icon name="next" /></Link>
                  ))}
                </p>
              )}
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}
