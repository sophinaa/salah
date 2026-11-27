import { useEffect, useRef } from 'react';
import { Link, NavLink } from 'react-router';
import { Icon, StarMark } from './Icon.jsx';
import { Dialog } from './Dialog.jsx';
import { madhhabName } from './common.jsx';
import { usePrefs } from '../state/prefs.jsx';
import { useUI } from '../state/ui.jsx';

export const NAV = [
  { to: '/', label: 'Home', end: true },
  { to: '/madhhabs', label: 'The Four Madhhabs', short: 'Madhhabs' },
  { to: '/compare', label: 'Compare Prayer', short: 'Compare' },
  { to: '/guide', label: 'Prayer Guide' },
  { to: '/recitations', label: 'Learn the Recitations', short: 'Recitations' },
  { to: '/practise', label: 'Practise' },
];

/** Reference pages: kept out of the main menu to keep it calm; in the drawer and footer. */
export const MORE = [
  { to: '/faq', label: 'Frequently Asked Questions' },
  { to: '/sources', label: 'Sources' },
  { to: '/about', label: 'About' },
  { to: '/bookmarks', label: 'Bookmarked steps' },
  { to: '/search', label: 'Search' },
];

export function Header() {
  const { prefs } = usePrefs();
  const { dialog, openDialog } = useUI();
  const ref = useRef(null);

  // Publish the header's real height so sticky elements sit just beneath it.
  useEffect(() => {
    const set = () => ref.current && document.documentElement.style.setProperty('--header-h', `${ref.current.offsetHeight}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);

  return (
    <header className="site-header" ref={ref}>
      <div className="header-inner">
        <Link className="brand" to="/" aria-label="Pray With Understanding — home">
          <StarMark className="brand-mark" />
          <span className="brand-text">
            Pray With <em>Understanding</em>
          </span>
        </Link>
        <nav className="nav-desktop" aria-label="Main">
          <ul>
            {NAV.map((n) => (
              <li key={n.to}>
                <NavLink to={n.to} end={n.end}>
                  {n.short || n.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="header-tools">
          <button type="button" className="madhhab-chip" aria-haspopup="dialog" onClick={() => openDialog('picker')}>
            <span className="chip-label">Guide</span>
            <span className="chip-value">{prefs.madhhab ? madhhabName(prefs.madhhab) : 'Choose madhhab'}</span>
            <Icon name="chevron" />
          </button>
          <Link className="icon-btn search-link" to="/search" aria-label="Search">
            <Icon name="search" />
          </Link>
          <button type="button" className="icon-btn" aria-label="Reading and display settings" aria-haspopup="dialog" onClick={() => openDialog('settings')}>
            <Icon name="settings" />
          </button>
          <button
            type="button"
            className="icon-btn nav-toggle"
            aria-label="Open menu"
            aria-expanded={dialog === 'nav'}
            aria-controls="nav-drawer"
            onClick={() => openDialog('nav')}
          >
            <Icon name="menu" />
          </button>
        </div>
      </div>
    </header>
  );
}

export function NavDrawer() {
  const { prefs } = usePrefs();
  const { dialog, openDialog, closeDialog } = useUI();
  const m = prefs.madhhab;
  return (
    <Dialog open={dialog === 'nav'} onClose={closeDialog} className="drawer" label="Menu">
      <div id="nav-drawer">
        <div className="drawer-head">
          <span className="drawer-title">Menu</span>
          <button type="button" className="icon-btn" aria-label="Close menu" onClick={closeDialog}>
            <Icon name="close" />
          </button>
        </div>
        <nav aria-label="Main">
          <ul className="drawer-list">
            {NAV.map((n) => (
              <li key={n.to}>
                <NavLink to={n.to} end={n.end} onClick={closeDialog}>
                  {n.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <p className="drawer-sub">More</p>
          <ul className="drawer-list drawer-list-quiet">
            {MORE.map((n) => (
              <li key={n.to}>
                <NavLink to={n.to} onClick={closeDialog}>
                  {n.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="drawer-madhhab">
          <p className="eyebrow">Your prayer guide</p>
          <p className="drawer-current">{m ? madhhabName(m) : 'Not chosen yet'}</p>
          <button type="button" className="btn btn-secondary btn-block" onClick={() => openDialog('picker')}>
            {m ? 'Change madhhab' : 'Choose a madhhab'}
          </button>
          <button type="button" className="btn btn-ghost btn-block" onClick={() => openDialog('settings')}>
            Reading settings
          </button>
        </div>
      </div>
    </Dialog>
  );
}
