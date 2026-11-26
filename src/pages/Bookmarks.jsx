import { Link } from 'react-router';
import { Icon } from '../components/Icon.jsx';
import { PageHead } from '../components/common.jsx';
import { usePrefs } from '../state/prefs.jsx';
import { useTitle } from '../hooks.js';
import { BookmarkList } from './Guide.jsx';

export default function Bookmarks() {
  const { prefs } = usePrefs();
  useTitle('Bookmarked steps');
  return (
    <div className="container narrow">
      <PageHead title="Bookmarked steps" lede="Steps you have saved while using the prayer guide." />
      {prefs.bookmarks.length ? (
        <BookmarkList marks={prefs.bookmarks} />
      ) : (
        <p className="hint">
          <Icon name="bookmark" /> You have no bookmarks yet. Use “Bookmark this step” on any step of the <Link to="/guide">prayer guide</Link>.
        </p>
      )}
    </div>
  );
}
