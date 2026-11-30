/**
 * App-style shell.
 *  - Phones: a slim top bar (back button + title) and a bottom tab bar.
 *  - Larger screens: a left sidebar with the same sections.
 * Each route declares which tab it belongs to, its title and its "up" screen.
 */
import { useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { Icon, StarMark } from './Icon.jsx';
import { madhhabName } from './common.jsx';
import { usePrefs } from '../state/prefs.jsx';
import { useUI } from '../state/ui.jsx';
import { PRAYER_BY_ID } from '../data/prayers.js';
import { MADHHAB_BY_ID } from '../data/madhhabs.js';

const TABS = [
  { id: 'home', to: '/', label: 'Home', icon: 'home' },
  { id: 'learn', to: '/learn', label: 'Learn', icon: 'learn' },
  { id: 'pray', to: '/guide', label: 'Pray', icon: 'pray' },
  { id: 'recite', to: '/recitations', label: 'Recite', icon: 'recite' },
  { id: 'practise', to: '/practise', label: 'Practise', icon: 'practise' },
];

/** Tools shown in the sidebar under the main sections (on phones, reached from Home and More). */
const TOOLS = [
  { to: '/times', label: 'Prayer times', icon: 'times' },
  { to: '/qibla', label: 'Qibla', icon: 'qibla' },
];

export const MORE_LINKS = [
  { to: '/times', label: 'Prayer times' },
  { to: '/qibla', label: 'Qibla' },
  { to: '/bookmarks', label: 'Bookmarked steps' },
  { to: '/search', label: 'Search' },
  { to: '/faq', label: 'Frequently asked questions' },
  { to: '/sources', label: 'Sources' },
  { to: '/about', label: 'About and reviewers' },
];

/** Which tab a screen belongs to, its title, its "up" screen, and whether it is a focused flow. */
function routeMeta(pathname, search) {
  const [a, b, c] = pathname.split('/').filter(Boolean);
  const q = new URLSearchParams(search);
  const prayer = PRAYER_BY_ID[b];
  switch (a) {
    case undefined:
      return { tab: 'home', title: 'Pray With Understanding', parent: null, depth: 0 };
    case 'learn':
      return { tab: 'learn', title: 'Learn', parent: null, depth: 0 };
    case 'madhhabs':
      return b
        ? { tab: 'learn', title: MADHHAB_BY_ID[b]?.name ?? 'Madhhab', parent: '/madhhabs', depth: 2 }
        : { tab: 'learn', title: 'The four madhhabs', parent: '/learn', depth: 1 };
    case 'compare':
      return { tab: 'learn', title: 'Compare', parent: '/learn', depth: 1 };
    case 'faq':
      return { tab: 'learn', title: 'Questions', parent: '/learn', depth: 1 };
    case 'choose':
      return { tab: 'pray', title: 'Choose a guide', parent: '/guide', depth: 1 };
    case 'guide':
      if (!b) return { tab: 'pray', title: 'Prayer guide', parent: null, depth: 0 };
      if (!c) return { tab: 'pray', title: prayer?.name ?? 'Prayer', parent: '/guide', depth: 1 };
      return { tab: 'pray', title: prayer?.name ?? 'Prayer', parent: `/guide/${b}`, depth: 2, focus: c !== 'done' };
    case 'recitations':
      return q.get('group')
        ? { tab: 'recite', title: 'Recitations', parent: '/recitations', depth: 1 }
        : { tab: 'recite', title: 'Recitations', parent: null, depth: 0 };
    case 'practise':
      return q.get('game')
        ? { tab: 'practise', title: 'Practise', parent: '/practise', depth: 1 }
        : { tab: 'practise', title: 'Practise', parent: null, depth: 0 };
    case 'steps':
      return { tab: 'pray', title: prayer ? `${prayer.name} · shared steps` : 'Shared steps', parent: '/guide', depth: 2, focus: true };
    case 'times':
      return { tab: null, title: 'Prayer times', parent: '/', depth: 1 };
    case 'qibla':
      return { tab: null, title: 'Qibla', parent: '/', depth: 1 };
    case 'more':
      return { tab: null, title: 'More', parent: null, depth: 0 };
    case 'bookmarks':
    case 'search':
    case 'sources':
    case 'about':
      return { tab: null, title: { bookmarks: 'Bookmarks', search: 'Search', sources: 'Sources', about: 'About' }[a], parent: '/more', depth: 1 };
    default:
      return { tab: null, title: 'Not found', parent: '/', depth: 1 };
  }
}

function MadhhabButton({ compact }) {
  const { prefs } = usePrefs();
  const { openDialog } = useUI();
  return (
    <button type="button" className={`madhhab-chip${compact ? ' is-compact' : ''}`} aria-haspopup="dialog" onClick={() => openDialog('picker')}>
      {!compact && <span className="chip-label">Your guide</span>}
      <span className="chip-value">{prefs.madhhab ? madhhabName(prefs.madhhab) : 'Choose madhhab'}</span>
      <Icon name="chevron" />
    </button>
  );
}

/** Left sidebar on larger screens. */
export function Sidebar({ meta }) {
  const { openDialog } = useUI();
  return (
    <aside className="sidebar" aria-label="App navigation">
      <Link className="side-brand" to="/" aria-label="Pray With Understanding: home">
        <StarMark className="brand-mark" />
        <span>
          Pray With <em>Understanding</em>
        </span>
      </Link>
      <nav aria-label="Main">
        <ul className="side-tabs">
          {TABS.map((t) => (
            <li key={t.id}>
              {/* Plain Link: a tab is "current" for its whole section (e.g. Learn on /compare), not just its own URL */}
              <Link to={t.to} className={meta.tab === t.id ? 'is-active' : undefined} aria-current={meta.tab === t.id ? 'page' : undefined}>
                <Icon name={t.icon} />
                {t.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <nav aria-label="Tools">
        <ul className="side-tabs side-tools">
          {TOOLS.map((t) => (
            <li key={t.to}>
              <NavLink to={t.to} className={({ isActive }) => (isActive ? 'is-active' : undefined)}>
                <Icon name={t.icon} />
                {t.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className="side-guide">
        <MadhhabButton />
      </div>
      <nav aria-label="More" className="side-more">
        <ul>
          {MORE_LINKS.filter((l) => !TOOLS.some((t) => t.to === l.to)).map((l) => (
            <li key={l.to}>
              <NavLink to={l.to}>{l.label}</NavLink>
            </li>
          ))}
          <li>
            <button type="button" className="link-like" onClick={() => openDialog('settings')}>
              Reading settings
            </button>
          </li>
        </ul>
      </nav>
      <p className="side-note">
        An educational guide, not a replacement for a qualified teacher. The Imams’ lives and methods are based on Muhammad Abu Zahra’s <cite>The Four Imams</cite>. Prayer rulings are awaiting scholarly review. <Link to="/sources">Sources</Link>
      </p>
    </aside>
  );
}

/** Slim top bar: back (or logo), screen title, madhhab and settings. */
export function TopBar({ meta }) {
  const { openDialog } = useUI();
  const ref = useRef(null);
  // Publish the bar's height so sticky elements can sit beneath it.
  useEffect(() => {
    const set = () => ref.current && document.documentElement.style.setProperty('--header-h', `${ref.current.offsetHeight}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);

  return (
    <header className={`topbar${meta.parent ? ' has-parent' : ''}`} ref={ref}>
      {meta.parent ? (
        <Link className="icon-btn topbar-back" to={meta.parent} aria-label="Back">
          <Icon name="back" />
        </Link>
      ) : (
        <Link className="topbar-logo" to="/" aria-label="Pray With Understanding: home">
          <StarMark className="brand-mark" />
        </Link>
      )}
      {/* Top-level screens show their own large heading, so the bar only titles sub-screens */}
      <p className="topbar-title" aria-hidden="true">
        {meta.parent ? meta.title : ''}
      </p>
      <div className="topbar-tools">
        <MadhhabButton compact />
        <button type="button" className="icon-btn" aria-label="Reading and display settings" aria-haspopup="dialog" onClick={() => openDialog('settings')}>
          <Icon name="settings" />
        </button>
        <Link className="icon-btn topbar-more" to="/more" aria-label="More">
          <Icon name="more" />
        </Link>
      </div>
    </header>
  );
}

/** Bottom tab bar on phones. Hidden during focused flows (a prayer in progress). */
export function TabBar({ meta }) {
  return (
    <nav className="tabbar" aria-label="Main">
      {TABS.map((t) => (
        <Link key={t.id} to={t.to} className={`tab${meta.tab === t.id ? ' is-active' : ''}`} aria-current={meta.tab === t.id ? 'page' : undefined}>
          <Icon name={t.icon} />
          <span>{t.label}</span>
        </Link>
      ))}
    </nav>
  );
}

/**
 * The key that decides when the screen "changes" for the slide transition.
 * Steps within one prayer share a key, so the figure can animate between poses
 * instead of the whole screen sliding.
 */
function screenKey(pathname, search) {
  const parts = pathname.split('/').filter(Boolean);
  if (parts[0] === 'guide' && parts[2] && parts[2] !== 'done') return `/guide/${parts[1]}/step`;
  if (parts[0] === 'steps' && parts[2]) return `/steps/${parts[1]}/step`;
  if (parts[0] === 'compare') return '/compare';
  return pathname + (parts[0] === 'recitations' || parts[0] === 'practise' ? search : '');
}

/** Direction of travel: deeper screens slide in from the right, going up slides back. */
export function useTransition(meta, key) {
  const last = useRef({ key, depth: meta.depth, tab: meta.tab });
  const dir = useRef('none');
  if (last.current.key !== key) {
    dir.current = meta.tab !== last.current.tab ? 'fade' : meta.depth > last.current.depth ? 'forward' : meta.depth < last.current.depth ? 'back' : 'fade';
    last.current = { key, depth: meta.depth, tab: meta.tab };
  }
  return dir.current;
}

export function useMeta() {
  const { pathname, search } = useLocation();
  return { meta: routeMeta(pathname, search), key: screenKey(pathname, search) };
}
