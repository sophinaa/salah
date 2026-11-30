import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { Icon } from '../components/Icon.jsx';
import { PageHead } from '../components/common.jsx';
import { usePrefs } from '../state/prefs.jsx';
import { useTitle } from '../hooks.js';
import { qiblaBearing } from '../times/compute.js';

const POINTS = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
const pointOf = (deg) => POINTS[Math.round(deg / 45) % 8];

/**
 * Compass heading from the device, if it has a compass. iOS needs permission,
 * which can only be asked for from a tap, so `start` is called from a button.
 * Returns { heading, status }: status is 'idle' | 'live' | 'denied' | 'unsupported'.
 */
function useHeading() {
  const [heading, setHeading] = useState(null);
  const [status, setStatus] = useState('idle');
  const got = useRef(false);

  const listen = () => {
    const onOrient = (e) => {
      // iOS gives the compass heading directly; elsewhere an absolute alpha counts clockwise from north the other way.
      const h = typeof e.webkitCompassHeading === 'number' ? e.webkitCompassHeading : e.absolute && e.alpha != null ? 360 - e.alpha : null;
      if (h == null) return;
      got.current = true;
      setHeading((h + 360) % 360);
      setStatus('live');
    };
    const type = 'ondeviceorientationabsolute' in window ? 'deviceorientationabsolute' : 'deviceorientation';
    window.addEventListener(type, onOrient);
    // If no compass reading arrives, the device has no usable compass here.
    const t = setTimeout(() => !got.current && setStatus('unsupported'), 2500);
    return () => {
      window.removeEventListener(type, onOrient);
      clearTimeout(t);
    };
  };

  const stop = useRef(null);
  useEffect(() => () => stop.current?.(), []);

  const start = async () => {
    if (!('DeviceOrientationEvent' in window)) return setStatus('unsupported');
    try {
      if (typeof DeviceOrientationEvent.requestPermission === 'function') {
        const r = await DeviceOrientationEvent.requestPermission();
        if (r !== 'granted') return setStatus('denied');
      }
      stop.current?.();
      stop.current = listen();
      setStatus('live');
    } catch {
      setStatus('denied');
    }
  };
  return { heading, status, start };
}

/** A pixel compass: the ring turns with the device; the arrow shows the qibla. */
function Compass({ bearing, heading }) {
  const ring = heading == null ? 0 : -heading;
  return (
    <svg className="compass" viewBox="0 0 64 64" shapeRendering="crispEdges" role="img" aria-label={`Qibla is ${Math.round(bearing)} degrees from north${heading != null ? `; turn until the arrow points straight up` : ''}`}>
      <g transform={`rotate(${ring} 32 32)`}>
        <rect className="compass-ring" x="6" y="6" width="52" height="52" />
        <rect className="compass-face" x="8" y="8" width="48" height="48" />
        {[0, 90, 180, 270].map((d) => (
          <rect key={d} className="compass-tick" x="31" y="9" width="2" height="5" transform={`rotate(${d} 32 32)`} />
        ))}
        <text className="compass-n" x="32" y="21" textAnchor="middle">N</text>
        <g transform={`rotate(${bearing} 32 32)`}>
          <rect className="compass-arrow" x="31" y="14" width="2" height="18" />
          <rect className="compass-arrow" x="29" y="16" width="6" height="2" />
          <rect className="compass-arrow" x="30" y="14" width="4" height="2" />
          <rect className="compass-kaaba" x="28" y="8" width="8" height="6" />
        </g>
        <rect className="compass-hub" x="30" y="30" width="4" height="4" />
      </g>
      <rect className="compass-mark" x="31" y="1" width="2" height="5" />
    </svg>
  );
}

export default function Qibla() {
  useTitle('Qibla');
  const { prefs } = usePrefs();
  const { heading, status, start } = useHeading();
  const place = prefs.place;

  if (!place) {
    return (
      <div className="container narrow">
        <PageHead title="Qibla" lede="The direction of the Ka‘bah in Makkah from where you are." />
        <p>To work out the qibla, first set your location.</p>
        <Link className="btn btn-primary" to="/times">
          Set your location <Icon name="next" />
        </Link>
      </div>
    );
  }

  const bearing = qiblaBearing(place);
  const turn = heading == null ? null : ((bearing - heading + 540) % 360) - 180; // −180…180
  return (
    <div className="container narrow qibla-page">
      <PageHead title="Qibla" lede={`From ${place.name}: the direction of the Ka‘bah in Makkah.`} />
      <p className="qibla-bearing">
        <span className="qibla-deg">{Math.round(bearing)}°</span> from north ({pointOf(bearing)})
      </p>
      <Compass bearing={bearing} heading={heading} />
      <div className="qibla-status" aria-live="polite">
        {status === 'idle' && (
          <>
            <button type="button" className="btn btn-primary" onClick={start}>
              <Icon name="qibla" /> Use the compass
            </button>
            <p className="fine">Hold your phone flat. On some phones you’ll be asked to allow motion and orientation.</p>
          </>
        )}
        {status === 'live' && heading != null && (
          <p className="qibla-turn">{Math.abs(turn) <= 5 ? 'You are facing the qibla.' : `Turn ${turn > 0 ? 'right' : 'left'} about ${Math.abs(Math.round(turn))}°.`}</p>
        )}
        {status === 'live' && heading == null && <p>Waiting for the compass…</p>}
        {(status === 'unsupported' || status === 'denied') && (
          <div className="callout">
            <Icon name="info" />
            <p>
              {status === 'denied' ? 'Compass access was not allowed. ' : 'No compass was found on this device. '}
              Use the bearing above with a separate compass: face <strong>{Math.round(bearing)}°</strong> from north ({pointOf(bearing)}).
            </p>
          </div>
        )}
      </div>
      <p className="fine qibla-hint">
        If the direction seems wrong, calibrate the compass by moving your phone in a slow figure-of-eight, and keep it away from metal and magnets.
      </p>
    </div>
  );
}
