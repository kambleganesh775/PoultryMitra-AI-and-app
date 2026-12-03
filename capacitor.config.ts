import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.poultrymitra.ai',
  appName: 'PoultryMitra AI',
  webDir: 'dist',
  android: {
    webContentsDebuggingEnabled: false
  },
  server: {
    androidScheme: 'https',
    allowNavigation: [
      'translate.google.com',
      'translate.googleapis.com',
      'generativelanguage.googleapis.com'
    ]
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 1500,
      launchAutoHide: true,
      backgroundColor: '#ea580c',
      androidSplashResourceName: 'splash',
      androidScaleType: 'CENTER_CROP',
      showSpinner: false
    },
    StatusBar: {
      style: 'DARK',
      backgroundColor: '#ea580c',
      overlaysWebView: false
    }
  }
};

export default config;
