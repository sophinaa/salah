/**
 * The one place that knows whether we are running inside the native app (Capacitor)
 * or in a normal browser. Everything else feature-detects through here, so the
 * website keeps working without any native code. Filled in by the native phase.
 */
export const native = {
  isNative: false,
  platform: 'web',
  geolocation: null,
};
