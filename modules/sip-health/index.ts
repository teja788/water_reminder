import { requireOptionalNativeModule } from 'expo';

interface SipHealthNative {
  isAvailable(): boolean;
  requestAccess(): Promise<boolean>;
  save(drinks: Array<{ id: string; t: number; ml: number }>): Promise<boolean>;
  remove(ids: string[]): Promise<boolean>;
}

/** null off iOS and in builds made before Apple Health support. */
export default requireOptionalNativeModule<SipHealthNative>('SipHealth');
