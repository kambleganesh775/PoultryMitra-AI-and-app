# PoultryMitra AI - Indian Farm Manager (Web & Android App) 🐔🌾

![PoultryMitra Cover](assets/cover.png)

**PoultryMitra AI** is a comprehensive, offline-first farm management **Web & Android application** purpose-built for the **Indian Poultry Farmer**. Powered by **Google Gemini AI** and packaged for Android with **Capacitor 8**, the app addresses the core challenges of rural poultry farming: volatile market rates, preventable diseases, financial & invoice tracking, and language barriers.

---

## 📥 Download Android App (APK)

Download the latest Android APK directly and install it on your phone:

* **Direct Download:** [**Download PoultryMitra-AI.apk**](https://github.com/kambleganesh775/PoultryMitra-AI-and-app/raw/main/PoultryMitra-AI.apk) *(v1.0 • ~4.9 MB • No embedded API keys)*
* **Note:** Core offline farm management (flocks, feed, health, invoices, PDF/Excel exports, backups) works out of the box. For AI features in a public APK, set `VITE_AI_PROXY_URL` to your deployed backend proxy ([`api/gemini.ts`](api/gemini.ts)) when building.
* **How to Install on Android:**
  1. Download `PoultryMitra-AI.apk` on your Android phone.
  2. Open the downloaded file from your **Downloads** folder or notification bar.
  3. If prompted, enable **Install from unknown sources / Allow from this source**.
  4. Tap **Install** and open **PoultryMitra AI**.

---

## 🎯 Key Capabilities

1. **AI-Powered Disease Diagnosis & Bird Scanner (Gemini Vision)**: `SmartScanner` analyzes bird photos to identify breeds, grade quality/health, estimate market rates, and flag health observations.
2. **Multilingual Expert Advice (Gemini Chat)**: `AIChat` supports **English, Hindi, and Marathi**, giving farmers quick brooding, feed, and disease management guidance with image/file attachments.
3. **Low-Capital Business Planning**: Generates poultry farm plans tailored to Indian rural budgets and breed economics.
4. **Flock, Feed, Health & Billing Management**: Track batches/mortality, inventory/feed, vaccination schedules, sales/expenses, and generate PDF invoices & Excel reports.
5. **Offline-First & Native Android Ready**: Core farm data is stored locally on-device (`localStorage` + JSON backup/restore), Tailwind CSS is bundled offline, and Android native APIs handle hardware Back navigation, StatusBar, SplashScreen, camera capture, and file sharing.

---

## ⚙️ Technical Stack

* **Frontend**: React 19, TypeScript, Tailwind CSS (bundled via PostCSS/Vite for offline support), Lucide Icons, Recharts
* **Mobile Runtime**: Capacitor 8 (`@capacitor/core`, `@capacitor/android`) — Package ID `com.poultrymitra.ai`
* **Native Android Plugins**: `@capacitor/app` (hardware Back button), `@capacitor/status-bar`, `@capacitor/splash-screen`, `@capacitor/filesystem`, `@capacitor/share`
* **Routing**: React Router DOM (`HashRouter` for reliable offline/WebView navigation)
* **Data Persistence**: Local `localStorage` abstraction (`services/db.ts`) with JSON backup & restore
* **Exports**: `jspdf` + `jspdf-autotable` (PDF invoices/reports) and `xlsx` (Excel spreadsheets), integrated with Android's native Share/Save sheet via `services/nativeUtils.ts`
* **Artificial Intelligence**: `@google/genai` SDK (`gemini-3.5-flash-lite`)
* **Security**: `dompurify` (XSS sanitization) and Content Security Policy in `index.html`

---

## 🚀 Local Web Setup

### Prerequisites
* Node.js 20+ and npm

### Steps

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env`:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   # Recommended for public APK distribution (keeps zero API keys inside the APK):
   VITE_AI_PROXY_URL=
   ```
   * **Web (`npm run dev` & Vercel):** Calls are routed securely through `/api/gemini` ([`api/gemini.ts`](api/gemini.ts)) so your `GEMINI_API_KEY` stays server-side and is never exposed in browser JavaScript.
   * **Android APK:**
     * With `VITE_AI_PROXY_URL` set (e.g. `https://your-app.vercel.app`), the APK routes AI requests through your Vercel backend with **zero API keys embedded in the APK**.
     * Without `VITE_AI_PROXY_URL` (local/private APK build), `android/app/build.gradle` encodes your local `.env` key with a per-build XOR mask into native `SecureConfigPlugin` so plain-text keys are never written into `dist/` JS assets.

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

---

## 📱 Android App & APK Guide

> **Security Note:** The published `PoultryMitra-AI.apk` is built with **no embedded API keys** (all other `*.apk`, `*.aab`, and keystore files are ignored in `.gitignore`). For public APK distribution with AI enabled, deploy the included Vercel backend ([`api/gemini.ts`](api/gemini.ts)) and set `VITE_AI_PROXY_URL`.

### Install the Pre-Built APK on an Android Phone
* Download [**PoultryMitra-AI.apk**](https://github.com/kambleganesh775/PoultryMitra-AI-and-app/raw/main/PoultryMitra-AI.apk) (~4.9 MB, built without embedded API keys) directly to your Android device and open it to install, **or**
* Connect your phone with **USB Debugging** enabled and run:
  ```powershell
  adb install -r PoultryMitra-AI.apk
  ```

### Rebuild the APK Locally
Requires **Java 21 (JDK)** and **Android SDK (Platform 36 & Build-Tools 36.0.0)**.

* **Windows one-command build** (builds web assets, syncs Capacitor, runs Gradle `assembleDebug`, and updates `PoultryMitra-AI.apk`):
  ```powershell
  npm run android:apk
  ```
* **Sync web changes to the Android project:**
  ```bash
  npm run android:sync
  ```
* **Open in Android Studio:**
  ```bash
  npm run android:open
  ```
* **Manual Gradle build:**
  ```bash
  cd android
  ./gradlew assembleDebug   # or .\gradlew.bat assembleDebug on Windows
  ```

### Automated APK Builds (GitHub Actions)
The workflow in [`.github/workflows/android-apk.yml`](.github/workflows/android-apk.yml) automatically builds `app-debug.apk` on pushes to `main`/`master` or manual dispatch. Add `AI_PROXY_URL` to your repository **Settings → Secrets and variables → Actions** if you want the CI-built APK to connect to your deployed backend proxy.

---

## 📂 Project Structure

```text
├── App.tsx                       # Router, auth guard, and Capacitor native initialization
├── index.html / index.tsx        # App shell, CSP, safe-area viewport, offline CSS entry
├── index.css                     # Bundled Tailwind CSS & safe-area mobile styles
├── capacitor.config.ts           # Capacitor 8 configuration (com.poultrymitra.ai)
├── api/
│   └── gemini.ts                 # Serverless backend proxy for Gemini API requests
├── components/                   # React feature modules (Dashboard, SmartScanner, AIChat, etc.)
├── services/
│   ├── db.ts                     # Offline-first localStorage auth & farm data collections
│   ├── geminiService.ts          # Google GenAI integration
│   ├── exportUtils.ts            # PDF & Excel report/invoice generation
│   └── nativeUtils.ts            # Android StatusBar, SplashScreen, Back button & Share helpers
├── android/                      # Native Android Studio / Gradle project
├── scripts/build-apk.ps1         # Windows PowerShell script to build & export PoultryMitra-AI.apk
└── .github/workflows/            # GitHub Actions CI workflow for Android APK artifacts
```

---

## 📜 Available npm Scripts

| Script | Description |
| :--- | :--- |
| `npm run dev` | Start Vite development server |
| `npm run build` | Build production web bundle into `dist/` |
| `npm run preview` | Preview production web build locally |
| `npm run lint` | Run ESLint across the project |
| `npm run test` | Run unit tests with Vitest |
| `npm run android:sync` | Build web assets and sync into `android/` |
| `npm run android:open` | Open the `android/` project in Android Studio |
| `npm run android:run` | Run on connected Android device/emulator via Capacitor |
| `npm run android:apk` | Build `dist/`, sync Android, compile debug APK, and update `PoultryMitra-AI.apk` |

---

## 🔒 Security & Privacy
Farmer data comes first. All flock records, transactions, invoices, and backups remain **on-device in local storage**, and `.env` secrets are excluded from version control. Internet access is only used for optional Google Gemini AI queries, market lookups, and Google Translate.
