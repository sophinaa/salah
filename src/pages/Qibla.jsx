import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { Icon } from '../components/Icon.jsx';
import { PageHead } from '../components/common.jsx';
import { usePrefs } from '../state/prefs.jsx';
import { useTitle } from '../hooks.js';
import { qiblaBearing } from '../times/compute.js';

import { LocationButton } from '../components/LocationButton.jsx';
import { compassHeading } from '../times/compass.js';

const POINTS = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
const pointOf = (deg) => POINTS[Math.round(deg / 45) % 8];

/**
 * Compass heading from the device, if it has a compass. iOS needs permission,
 * which can only be asked for from a tap, so `start` is called from a button.
 * Returns { heading, status }: status is 'idle' | 'waiting' | 'live' | 'denied' | 'unsupported'.
 */
function useHeading() {
  const [heading, setHeading] = useState(null);
  const [status, setStatus] = useState('idle');
  const got = useRef(false);
  const generation = useRef(0);

  const listen = () => {
    const onOrient = (e) => {
      // iOS gives the compass heading directly; elsewhere an absolute alpha counts clockwise from north the other way.
      const h = compassHeading(e, window.screen?.orientation?.angle ?? window.orientation ?? 0);
      if (h == null) return;
      got.current = true;
      setHeading((h + 360) % 360);
      setStatus('live');
    };
    window.addEventListener('deviceorientationabsolute', onOrient);
    window.addEventListener('deviceorientation', onOrient);
    // If no compass reading arrives, the device has no usable compass here.
    const t = setTimeout(() => !got.current && setStatus('unsupported'), 8000);
    return () => {
      window.removeEventListener('deviceorientationabsolute', onOrient);
      window.removeEventListener('deviceorientation', onOrient);
      clearTimeout(t);
    };
  };

  const stop = useRef(null);
  useEffect(() => () => { generation.current++; stop.current?.(); }, []);

  const start = async () => {
    const attempt = ++generation.current;
    stop.current?.();
    got.current = false;
    setHeading(null);
    if (!('DeviceOrientationEvent' in window) || !window.isSecureContext) return setStatus('unsupported');
    setStatus('waiting');
    try {
      if (typeof DeviceOrientationEvent.requestPermission === 'function') {
        const r = await DeviceOrientationEvent.requestPermission(true);
        if (attempt !== generation.current) return;
        if (r !== 'granted') return setStatus('denied');
      }
      stop.current?.();
      stop.current = listen();
    } catch {
      if (attempt === generation.current) setStatus('denied');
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

  // Live compass straight away where no permission is needed (Android, most browsers).
  // iPhones ask for permission, which Apple only allows from a tap on "Use the compass".
  useEffect(() => {
    const needsTap = typeof window.DeviceOrientationEvent?.requestPermission === 'function';
    if (place && !needsTap && window.isSecureContext) start();
  }, [place?.lat, place?.lng]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!place) {
    return (
      <div className="container narrow">
        <PageHead title="Qibla" lede="The direction of the Ka‘bah in Makkah from where you are." />
        <p>To work out the qibla, first set your location.</p>
        <LocationButton />
        <Link className="btn btn-secondary" to="/times">
          Choose a city <Icon name="next" />
        </Link>
      </div>
    );
  }

  const bearing = qiblaBearing(place);
  const turn = heading == null ? null : ((bearing - heading + 540) % 360) - 180; // −180…180
  return (
    <div className="container narrow qibla-page">
      <PageHead title="Qibla" lede={`${place.source === 'device' ? 'From where you are' : `From ${place.name}`}: the direction of the Ka‘bah in Makkah.`} />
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
        {status === 'waiting' && <p>Waiting for the compass… Hold your phone flat.</p>}
        {(status === 'unsupported' || status === 'denied') && (
          <div className="callout">
            <Icon name="info" />
            <p>
              {status === 'denied' ? 'Compass access was not allowed. ' : 'No compass was found on this device. '}
              Use the bearing above with a separate compass: face <strong>{Math.round(bearing)}°</strong> from north ({pointOf(bearing)}).
            </p>
          </div>
        )}
        {(status === 'unsupported' || status === 'denied') && (
          <button type="button" className="btn btn-secondary" onClick={start}>Try compass again</button>
        )}
      </div>
      <p className="fine qibla-hint">
        If the direction seems wrong, calibrate the compass by moving your phone in a slow figure-of-eight, and keep it away from metal and magnets.
      </p>
    </div>
  );
}
