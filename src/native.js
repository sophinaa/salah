/**
 * The one place that knows whether we are running inside the native app (Capacitor)
 * or in a normal browser. Everything else feature-detects through here, so the
 * website keeps working with no native code.
 */
import { Capacitor } from '@capacitor/core';
import { Preferences } from '@capacitor/preferences';
import { Geolocation } from '@capacitor/geolocation';
import { LocalNotifications } from '@capacitor/local-notifications';
import { Haptics, ImpactStyle } from '@capacitor/haptics';
import { StatusBar, Style } from '@capacitor/status-bar';
import { SplashScreen } from '@capacitor/splash-screen';
import { App } from '@capacitor/app';

const isNative = Capacitor.isNativePlatform();

export const native = {
  isNative,
  platform: Capacitor.getPlatform(), // 'ios' | 'android' | 'web'
  preferences: isNative ? Preferences : null,
  geolocation: isNative ? Geolocation : null,
  notifications: isNative ? LocalNotifications : null,
  app: isNative ? App : null,

  /** A light tap, used when moving between prayer steps (app only). */
  tap() {
    if (isNative) Haptics.impact({ style: ImpactStyle.Light }).catch(() => {});
  },

  /** Match the status bar to the theme (dark text on light themes). */
  setStatusBar(dark, color) {
    if (!isNative) return;
    StatusBar.setStyle({ style: dark ? Style.Dark : Style.Light }).catch(() => {});
    if (Capacitor.getPlatform() === 'android') StatusBar.setBackgroundColor({ color }).catch(() => {});
  },

  hideSplash() {
    if (isNative) SplashScreen.hide().catch(() => {});
  },
};
