import { Link } from 'react-router';
import { Icon } from '../components/Icon.jsx';
import { PageHead, Disclaimer, madhhabName } from '../components/common.jsx';
import { MORE_LINKS } from '../components/AppShell.jsx';
import { usePrefs } from '../state/prefs.jsx';
import { useUI } from '../state/ui.jsx';
import { useTitle } from '../hooks.js';

/** The More screen: settings and reference pages, as an app-style grouped list. */
export default function More() {
  const { prefs } = usePrefs();
  const { openDialog } = useUI();
  useTitle('More');
  return (
    <div className="container narrow">
      <PageHead title="More" />
      <h2 className="list-h">You</h2>
      <ul className="grouped-list">
        <li>
          <button type="button" onClick={() => openDialog('picker')}>
            <span>Prayer guide</span>
            <span className="list-value">{prefs.madhhab ? madhhabName(prefs.madhhab) : 'Not chosen'}</span>
            <Icon name="next" />
          </button>
        </li>
        <li>
          <button type="button" onClick={() => openDialog('settings')}>
            <span>Reading and display</span>
            <span className="list-value">Text, Arabic, theme</span>
            <Icon name="next" />
          </button>
        </li>
        {MORE_LINKS.slice(0, 4).map((l) => (
          <li key={l.to}>
            <Link to={l.to}>
              <span>{l.label}</span>
              {l.to === '/bookmarks' && <span className="list-value">{prefs.bookmarks.length || ''}</span>}
              <Icon name="next" />
            </Link>
          </li>
        ))}
      </ul>
      <h2 className="list-h">Information</h2>
      <ul className="grouped-list">
        {MORE_LINKS.slice(4).map((l) => (
          <li key={l.to}>
            <Link to={l.to}>
              <span>{l.label}</span>
              <Icon name="next" />
            </Link>
          </li>
        ))}
        <li>
          {/* A standalone page (also used as the stores' privacy policy URL) */}
          <a href="/privacy.html">
            <span>Privacy</span>
            <span className="list-value">No account, no tracking</span>
            <Icon name="next" />
          </a>
        </li>
      </ul>
      <Disclaimer compact />
    </div>
  );
}
