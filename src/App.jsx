import { useEffect, useRef } from 'react';
import { Link, Outlet, Route, Routes, useLocation } from 'react-router';
import { Header, NavDrawer } from './components/Header.jsx';
import { PickerDialog, SettingsDialog } from './components/Dialogs.jsx';
import { PageHead } from './components/common.jsx';
import { useUI } from './state/ui.jsx';
import { useTitle } from './hooks.js';
import Home from './pages/Home.jsx';
import Madhhabs from './pages/Madhhabs.jsx';
import Compare from './pages/Compare.jsx';
import { Choose, GuideIndex, GuidePrayer, GuideStep, GuideDone } from './pages/Guide.jsx';
import PrayerMode from './pages/PrayerMode.jsx';
import Recitations from './pages/Recitations.jsx';
import Faq from './pages/Faq.jsx';
import Sources from './pages/Sources.jsx';
import About from './pages/About.jsx';
import Bookmarks from './pages/Bookmarks.jsx';
import Search from './pages/Search.jsx';
import Practise from './pages/Practise.jsx';

/**
 * On navigation: scroll to top, move focus to the new page's heading and
 * announce it, so keyboard and screen-reader users know the page changed.
 */
function useRouteFocus() {
  const { pathname, search } = useLocation();
  const { announce, closeDialog } = useUI();
  const prev = useRef(null);

  useEffect(() => {
    const last = prev.current;
    prev.current = pathname;
    if (last === null) return; // first load: leave focus alone
    closeDialog();
    if (last === pathname) {
      // Only the query changed (e.g. a new comparison topic): stay in place.
      if (pathname === '/compare') {
        // New topic: bring the topic panel into view and put focus on its heading.
        const h = document.getElementById('cmp-h');
        h?.focus({ preventScroll: true });
        h?.closest('section')?.scrollIntoView({ block: 'start', behavior: 'instant' });
      } else if (pathname === '/recitations' || pathname === '/practise') {
        // A new group or game is effectively a new page.
        window.scrollTo({ top: 0, behavior: 'instant' });
        document.getElementById('page-title')?.focus({ preventScroll: true });
        announce(document.title);
      }
      return;
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    const target =
      (pathname === '/search' && document.getElementById('search-input')) ||
      (pathname.startsWith('/madhhabs/') && document.getElementById('detail-h')) ||
      document.getElementById('page-title');
    target?.focus({ preventScroll: !pathname.startsWith('/madhhabs/') });
    announce(document.title);
  }, [pathname, search]); // eslint-disable-line react-hooks/exhaustive-deps
}

function Layout() {
  return (
    <>
      <a className="skip-link" href="#main" onClick={(e) => { e.preventDefault(); (document.getElementById('page-title') || document.getElementById('main'))?.focus(); }}>
        Skip to main content
      </a>
      <Header />
      <NavDrawer />
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <footer className="site-footer pattern-bg">
        <div className="footer-inner">
          <div>
            <p className="footer-brand">Pray With Understanding</p>
            <p className="fine">An educational guide, not a replacement for learning from a qualified teacher. Content on this site is awaiting scholarly review.</p>
          </div>
          <nav aria-label="Footer">
            <ul>
              {[['/madhhabs', 'The Four Madhhabs'], ['/compare', 'Compare Prayer'], ['/guide', 'Prayer Guide'], ['/recitations', 'Recitations'], ['/practise', 'Practise'], ['/faq', 'FAQ'], ['/sources', 'Sources'], ['/about', 'About & reviewers']].map(([to, label]) => (
                <li key={to}>
                  <Link to={to}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </footer>
    </>
  );
}

function NotFound() {
  useTitle('Page not found');
  return (
    <div className="container narrow">
      <PageHead title="Page not found" lede="That page does not exist." />
      <Link className="btn btn-primary" to="/">
        Go to the home page
      </Link>
    </div>
  );
}

export default function App() {
  useRouteFocus();
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="madhhabs" element={<Madhhabs />} />
          <Route path="madhhabs/:id" element={<Madhhabs />} />
          <Route path="compare" element={<Compare />} />
          <Route path="choose" element={<Choose />} />
          <Route path="guide" element={<GuideIndex />} />
          <Route path="guide/:prayerId" element={<GuidePrayer />} />
          <Route path="guide/:prayerId/done" element={<GuideDone />} />
          <Route path="guide/:prayerId/:step" element={<GuideStep />} />
          <Route path="recitations" element={<Recitations />} />
          <Route path="practise" element={<Practise />} />
          <Route path="faq" element={<Faq />} />
          <Route path="sources" element={<Sources />} />
          <Route path="about" element={<About />} />
          <Route path="bookmarks" element={<Bookmarks />} />
          <Route path="search" element={<Search />} />
          <Route path="*" element={<NotFound />} />
        </Route>
        {/* Prayer Mode is distraction-free: no header, footer or navigation. */}
        <Route path="pray/:prayerId/:step" element={<PrayerMode />} />
      </Routes>
      <SettingsDialog />
      <PickerDialog />
    </>
  );
}
