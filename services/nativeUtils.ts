import { Capacitor, registerPlugin } from '@capacitor/core';
import { App as CapApp } from '@capacitor/app';
import { StatusBar, Style } from '@capacitor/status-bar';
import { SplashScreen } from '@capacitor/splash-screen';
import { Filesystem, Directory } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';

interface SecureConfigPlugin {
  getApiKey(): Promise<{ apiKey: string }>;
}

const SecureConfig = registerPlugin<SecureConfigPlugin>('SecureConfig');

/**
 * Retrieves the obfuscated API key from the native Android SecureConfig plugin.
 * Returns an empty string on web or when not configured.
 */
export const getNativeApiKey = async (): Promise<string> => {
  if (!isNativePlatform()) {
    return '';
  }
  try {
    const res = await SecureConfig.getApiKey();
    return res?.apiKey || '';
  } catch {
    return '';
  }
};

/**
 * Returns true when running inside a native Capacitor Android/iOS container.
 */
export const isNativePlatform = (): boolean => {
  try {
    return Capacitor.isNativePlatform();
  } catch {
    return false;
  }
};

/**
 * Initializes native Android UI behaviors: status bar styling, splash screen hide,
 * and hardware back button navigation for HashRouter.
 * Returns a cleanup function to unregister listeners on unmount.
 */
export const initNativeApp = (): (() => void) => {
  if (!isNativePlatform()) {
    return () => {};
  }

  let backListenerHandle: { remove: () => Promise<void> } | null = null;

  (async () => {
    try {
      await StatusBar.setStyle({ style: Style.Dark });
      await StatusBar.setBackgroundColor({ color: '#ea580c' });
      await StatusBar.setOverlaysWebView({ overlay: false });
    } catch (err) {
      console.warn('StatusBar setup skipped:', err);
    }

    try {
      await SplashScreen.hide();
    } catch (err) {
      console.warn('SplashScreen hide skipped:', err);
    }

    try {
      backListenerHandle = await CapApp.addListener('backButton', ({ canGoBack }) => {
        const hash = window.location.hash || '#/';
        const isRootRoute = hash === '#/' || hash === '#/login' || hash === '';
        if (canGoBack && !isRootRoute) {
          window.history.back();
        } else {
          CapApp.exitApp();
        }
      });
    } catch (err) {
      console.warn('BackButton listener setup skipped:', err);
    }
  })();

  return () => {
    if (backListenerHandle) {
      backListenerHandle.remove().catch(() => {});
    }
  };
};

/**
 * Saves a base64-encoded file into app cache and invokes the native share/save sheet on Android.
 */
export const saveAndShareNativeFile = async (
  fileName: string,
  base64Data: string,
  dialogTitle: string = 'Save or Share File'
): Promise<void> => {
  const cleanBase64 = base64Data.includes(',') ? base64Data.split(',')[1] : base64Data;
  const result = await Filesystem.writeFile({
    path: fileName,
    data: cleanBase64,
    directory: Directory.Cache,
    recursive: true,
  });

  await Share.share({
    title: fileName,
    url: result.uri,
    dialogTitle,
  });
};

/**
 * Encodes a UTF-8 string into base64 safely (supports Unicode/Hindi/Marathi characters).
 */
export const utf8ToBase64 = (text: string): string => {
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
};
