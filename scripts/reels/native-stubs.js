/**
 * Web stand-ins for the native modules App.tsx imports, so the reels film the
 * real app instead of a copy of it. render.mjs points every native package at
 * this one file. Nothing here draws anything.
 */
export * from 'react-native-web';

/** iPhone 16, in points. The stage is 1080 px wide, so without this the app
 *  would lay itself out as an iPad. */
export const PHONE = { width: 393, height: 852 };
export const useWindowDimensions = () => ({ ...PHONE, scale: 3, fontScale: 1 });
export const useColorScheme = () => document.documentElement.dataset.theme;

// expo-status-bar (the stage draws the status bar)
export const StatusBar = () => null;

// expo-localization: the page's locale, kg + ml, 12-hour clock
export const getLocales = () => [
  { languageCode: navigator.language.slice(0, 2), measurementSystem: 'metric' },
];
export const getCalendars = () => [{ uses24hourClock: false }];

// @react-native-async-storage/async-storage: in memory, seeded by stage.js
export const storage = new Map();
export default {
  getItem: async (key) => storage.get(key) ?? null,
  setItem: async (key, value) => void storage.set(key, value),
};

// expo-notifications: permission granted, or Home would say "Reminders are off"
const granted = async () => ({ granted: true });
const nothing = async () => {};
export const getPermissionsAsync = granted;
export const requestPermissionsAsync = granted;
export const setNotificationHandler = nothing;
export const setNotificationCategoryAsync = nothing;
export const cancelAllScheduledNotificationsAsync = nothing;
export const scheduleNotificationAsync = nothing;
export const clearLastNotificationResponse = nothing;
export const useLastNotificationResponse = () => undefined;
export const SchedulableTriggerInputTypes = { DATE: 'date' };

// expo-store-review, expo-application
export const isAvailableAsync = async () => false;
export const requestReview = nothing;
export const nativeApplicationVersion = null;
export const getInstallationTimeAsync = async () => null;
