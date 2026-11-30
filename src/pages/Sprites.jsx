/**
 * Development-only review page (/sprites): every sprite in every theme, which
 * school stages use it, and the frames of one movement. Not included in production builds.
 */
import { GUIDES } from '../guide/builder.js';
import { Figure } from '../components/Figure.jsx';
import { SPRITES } from '../sprites/sprites.js';
import { POSES } from '../sprites/skeleton.js';
import { mixJoints, rasterize } from '../sprites/raster.js';
import { madhhabName } from '../components/common.jsx';

const THEMES = ['mint', 'midnight', 'sand', 'dusk'];

/** Which school stages (and stage variants) use each pose, read from the data. */
function usage() {
  const used = {};
  for (const [m, g] of Object.entries(GUIDES)) {
    for (const [key, s] of Object.entries(g.stages)) {
      for (const v of [s, ...Object.values(s.variants || {})]) {
        const pose = v.pose === '@standing' ? g.standingPose : v.pose;
        if (pose) (used[pose] ??= new Set()).add(`${madhhabName(m)} · ${key}`);
      }
    }
  }
  return used;
}

function Frames({ from, to }) {
  const a = POSES[from].j, b = POSES[to].j;
  const frames = [SPRITES[from], ...[0.25, 0.5, 0.75].map((t) => rasterize(mixJoints(a, b, t))), SPRITES[to]];
  return (
    <div className="sprite-frames">
      {frames.map((g, i) => (
        <pre key={i} className="sprite-ascii" aria-hidden="true">{g.join('\n')}</pre>
      ))}
    </div>
  );
}

export default function Sprites() {
  const used = usage();
  return (
    <div className="container sprites-page">
      <h1 id="page-title" tabIndex={-1}>Sprites (development only)</h1>
      <p className="lede">Every pose sprite in every theme, with the school stages that use it. Poses come from src/sprites/skeleton.js.</p>
      <table className="sprite-table">
        <thead>
          <tr>
            <th scope="col">Pose</th>
            {THEMES.map((t) => <th key={t} scope="col">{t}</th>)}
            <th scope="col">Home scene</th>
            <th scope="col">Used by</th>
          </tr>
        </thead>
        <tbody>
          {Object.keys(SPRITES).map((id) => (
            <tr key={id}>
              <th scope="row">{id}</th>
              {THEMES.map((t) => (
                <td key={t} data-theme={t} className="sprite-cell"><Figure pose={id} size="sm" animate={false} /></td>
              ))}
              <td className="sprite-cell scene"><Figure pose={id} size="sm" animate={false} /></td>
              <td className="fine">{used[id] ? [...used[id]].join(', ') : 'not used by any stage'}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <h2>One movement: standing → ruku</h2>
      <Frames from="sides" to="ruku" />
    </div>
  );
}
