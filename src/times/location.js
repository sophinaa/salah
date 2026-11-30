/**
 * Finding the device's location, only when the person taps "Use my location".
 * Coordinates are rounded to about 100 m and kept on the device. Uses the native
 * Geolocation plugin inside the app (see src/native.js) and the browser API on the web.
 */
import { native } from '../native.js';

const round = (n) => Math.round(n * 1000) / 1000;

export async function locateDevice() {
  if (native.isNative) {
    const permission = await native.geolocation.requestPermissions();
    if (permission.location !== 'granted' && permission.coarseLocation !== 'granted') {
      throw new Error('Location permission denied');
    }
  }
  const pos = native.isNative
    ? await native.geolocation.getCurrentPosition({ enableHighAccuracy: false, timeout: 15000 })
    : await new Promise((resolve, reject) => {
        if (!('geolocation' in navigator)) return reject(new Error('unavailable'));
        navigator.geolocation.getCurrentPosition(resolve, reject, { enableHighAccuracy: false, timeout: 15000, maximumAge: 0 });
      });
  return {
    name: 'Your location',
    country: '',
    lat: round(pos.coords.latitude),
    lng: round(pos.coords.longitude),
    tz: Intl.DateTimeFormat().resolvedOptions().timeZone,
    source: 'device',
  };
}

/** A friendly explanation of why finding the location failed, with what to do instead. */
export function locationError(e) {
  if (typeof window !== 'undefined' && window.isSecureContext === false) return 'Location only works on a secure (https) page. Please choose your city instead.';
  if (e?.code === 1 || /denied|permission/i.test(e?.message || '')) return 'Location permission was not given. You can choose your city instead.';
  if (e?.message === 'unavailable') return 'This device cannot share its location here. Please choose your city instead.';
  return 'Your location could not be found just now. Please try again, or choose your city.';
}

/** Follow an already selected device location while the app is visible. */
export function watchDevice(onPlace, onError) {
  const receive = (pos, error) => {
    if (error) { onError?.(error); return; }
    if (!pos) return;
    onPlace({ name: 'Your location', country: '', lat: round(pos.coords.latitude),
      lng: round(pos.coords.longitude), tz: Intl.DateTimeFormat().resolvedOptions().timeZone, source: 'device' });
  };
  const options = { enableHighAccuracy: false, timeout: 15000, maximumAge: 30000 };
  if (native.isNative) {
    let stopped = false;
    const id = native.geolocation.watchPosition(options, (pos, error) => { if (!stopped) receive(pos, error); });
    id.catch((error) => { if (!stopped) onError?.(error); });
    return () => { stopped = true; id.then((id) => native.geolocation.clearWatch({ id })).catch(() => {}); };
  }
  if (!navigator.geolocation) return () => {};
  const id = navigator.geolocation.watchPosition(receive, onError, options);
  return () => navigator.geolocation.clearWatch(id);
}
