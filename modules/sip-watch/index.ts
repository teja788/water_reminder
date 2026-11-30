import { requireOptionalNativeModule } from 'expo';

export interface WatchDrink {
  /** Epoch ms of the tap on the Watch. */
  t: number;
  ml: number;
}

interface SipWatchNative {
  take(): WatchDrink[];
  send(context: Record<string, string | number | boolean>): void;
  setShared(cupMl: number, oz: boolean): void;
  takeExternal(): WatchDrink[];
  addListener(event: 'onDrinks', listener: () => void): { remove(): void };
}

/** null off iOS (web, Android) and in builds made before the Watch app. */
export default requireOptionalNativeModule<SipWatchNative>('SipWatch');
