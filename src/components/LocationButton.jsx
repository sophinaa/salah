import { useState } from 'react';
import { Icon } from './Icon.jsx';
import { usePrefs } from '../state/prefs.jsx';
import { locateDevice, locationError } from '../times/location.js';

/** Request permission from an explicit tap, wherever location is needed. */
export function LocationButton({ onDone }) {
  const { update } = usePrefs();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const locate = async () => {
    setBusy(true);
    setError('');
    try {
      const place = await locateDevice();
      update({ place });
      onDone?.();
    } catch (e) {
      setError(locationError(e));
    } finally {
      setBusy(false);
    }
  };
  return <>
    <button type="button" className="btn btn-primary" onClick={locate} disabled={busy}>
      <Icon name="qibla" /> {busy ? 'Finding your location…' : 'Use my live location'}
    </button>
    {error && <p className="form-error" role="alert">{error}</p>}
  </>;
}
