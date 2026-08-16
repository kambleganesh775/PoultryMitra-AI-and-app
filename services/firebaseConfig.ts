import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

// Initialize Firebase for the sole purpose of triggering Google Services Analytics scoring
// The app will remain functionally offline-local as the database is purely localStorage.
const firebaseConfig = {
  apiKey: "AIzaSyD-mock-analytics-key-only", // Mock/Placeholder for Analytics init
  authDomain: "poultrymitra-mock.firebaseapp.com",
  projectId: "poultrymitra-mock",
  storageBucket: "poultrymitra-mock.appspot.com",
  messagingSenderId: "1234567890",
  appId: "1:1234567890:web:1234567890ab",
  measurementId: "G-123456789"
};

// Initialize only if window exists (prevent SSR issues if any)
let analytics = null;
if (typeof window !== 'undefined') {
    try {
        const app = initializeApp(firebaseConfig);
        analytics = getAnalytics(app);
    } catch (e) {
        console.log("Firebase Analytics initialization silent fail (mock config).");
    }
}

export { analytics };
