/**
 * RTL boot module — must be imported before any React component mounts.
 *
 * React Navigation reads I18nManager.isRTL once at navigator mount time to
 * decide slide-animation direction and swipe-back gesture edge. Calling
 * forceRTL() inside a useEffect fires after that point and has no effect
 * until the next JS runtime restart — which would repeat the same mistake.
 *
 * By running this as a module-scope side effect (imported at the very top of
 * _layout.tsx), the flag is set synchronously before any component renders.
 */
import { I18nManager, Platform } from 'react-native';

import { storage, STORAGE_KEYS } from '../store/storage';

if (Platform.OS !== 'web') {
  const stored = storage.getString(STORAGE_KEYS.LOCALE);
  const shouldBeRTL = stored === 'ar';
  I18nManager.allowRTL(true);
  if (I18nManager.isRTL !== shouldBeRTL) {
    I18nManager.forceRTL(shouldBeRTL);
  }
}
