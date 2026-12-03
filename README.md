# PoultryMitra AI - Indian Farm Manager (Web & Android App) 🐔🌾

![PoultryMitra Cover](assets/cover.png)

**PoultryMitra AI** is a comprehensive, offline-first farm management **Web & Android application** purpose-built for the **Indian Poultry Farmer**. Powered by **Google Gemini AI** and packaged for Android with **Capacitor 8**, the app addresses the core challenges of rural poultry farming: volatile market rates, preventable diseases, financial & invoice tracking, and language barriers.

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
* **Artificial Intelligence**: `@google/genai` SDK (`gemini-2.5-flash-lite`)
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
   Copy `.env.example` to `.env` and set your Gemini API key:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   VITE_GEMINI_API_KEY=your_gemini_api_key_here
   ```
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

Compiled `.apk` files are excluded from Git (`.gitignore`) so private API keys from `.env` are never published in public repositories. In-app, users can also set their own Gemini API key locally via **Sidebar → AI API Key**.

### Install on an Android Phone After Building
* Transfer the generated `PoultryMitra-AI.apk` (`android/app/build/outputs/apk/debug/app-debug.apk`) to your Android device and open it to install, **or**
* Connect your phone with **USB Debugging** enabled and run:
  ```powershell
  adb install -r PoultryMitra-AI.apk
  ```

### Build the APK Locally
Requires **Java 21 (JDK)** and **Android SDK (Platform 36 & Build-Tools 36.0.0)**.

* **Windows one-command build** (builds web assets, syncs Capacitor, runs Gradle `assembleDebug`, and writes `PoultryMitra-AI.apk` locally):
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
The workflow in [`.github/workflows/android-apk.yml`](.github/workflows/android-apk.yml) builds `app-debug.apk` on pushes to `main`/`master` or manual dispatch without baking private API keys into public artifacts. Users configure their Gemini API key directly in-app (**Sidebar → AI API Key**).

---

## 📂 Project Structure

```text
├── App.tsx                       # Router, auth guard, and Capacitor native initialization
├── index.html / index.tsx        # App shell, CSP, safe-area viewport, offline CSS entry
├── index.css                     # Bundled Tailwind CSS & safe-area mobile styles
├── capacitor.config.ts           # Capacitor 8 configuration (com.poultrymitra.ai)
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
| `npm run android:sync` | Build web assets and sync into `android/` |
| `npm run android:open` | Open the `android/` project in Android Studio |
| `npm run android:run` | Run on connected Android device/emulator via Capacitor |
| `npm run android:apk` | Build `dist/`, sync Android, compile debug APK, and update `PoultryMitra-AI.apk` |

---

## 🔒 Security & Privacy
Farmer data comes first. All flock records, transactions, invoices, and backups remain **on-device in local storage**, and `.env` secrets are excluded from version control. Internet access is only used for optional Google Gemini AI queries, market lookups, and Google Translate.
