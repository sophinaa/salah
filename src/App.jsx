import { useEffect, useRef } from 'react';
import { Link, Outlet, Route, Routes, useLocation } from 'react-router';
import { Sidebar, TopBar, TabBar, useMeta, useTransition } from './components/AppShell.jsx';
import { PickerDialog, SettingsDialog } from './components/Dialogs.jsx';
import { ReminderSync } from './components/NotificationSettings.jsx';
import { PageHead } from './components/common.jsx';
import { useUI } from './state/ui.jsx';
import { useTitle } from './hooks.js';
import { lazy, Suspense } from 'react';
import Home from './pages/Home.jsx';
import Times from './pages/Times.jsx';
import SharedStep from './pages/SharedGuide.jsx';
import Qibla from './pages/Qibla.jsx';
// Development-only sprite review page; removed from production builds.
const Sprites = import.meta.env.DEV ? lazy(() => import('./pages/Sprites.jsx')) : null;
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
import Learn from './pages/Learn.jsx';
import More from './pages/More.jsx';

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
  const { meta, key } = useMeta();
  const dir = useTransition(meta, key);
  return (
    <div className={`app${meta.focus ? ' is-focus' : ''}`}>
      <a className="skip-link" href="#main" onClick={(e) => { e.preventDefault(); (document.getElementById('page-title') || document.getElementById('main'))?.focus(); }}>
        Skip to main content
      </a>
      <Sidebar meta={meta} />
      <div className="app-main">
        <TopBar meta={meta} />
        <main id="main" tabIndex={-1}>
          <div key={key} className={`screen screen-${dir}`}>
            <Outlet />
          </div>
        </main>
      </div>
      {!meta.focus && <TabBar meta={meta} />}
    </div>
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
          <Route path="steps/:prayerId/:step" element={<SharedStep />} />
          <Route path="times" element={<Times />} />
          <Route path="qibla" element={<Qibla />} />
          <Route path="learn" element={<Learn />} />
          <Route path="more" element={<More />} />
          <Route path="sources" element={<Sources />} />
          <Route path="about" element={<About />} />
          <Route path="bookmarks" element={<Bookmarks />} />
          <Route path="search" element={<Search />} />
          {Sprites && (
            <Route
              path="sprites"
              element={
                <Suspense fallback={null}>
                  <Sprites />
                </Suspense>
              }
            />
          )}
          <Route path="*" element={<NotFound />} />
        </Route>
        {/* Prayer Mode is distraction-free: no header, footer or navigation. */}
        <Route path="pray/shared/:prayerId/:step" element={<PrayerMode shared />} />
        <Route path="pray/:prayerId/:step" element={<PrayerMode />} />
      </Routes>
      <SettingsDialog />
      <PickerDialog />
      <ReminderSync />
    </>
  );
}
