import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyBq3Le4m9F-xo0aa8p0rvVrI6frt3OS2Wg",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "peer-review-app-b7d39.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "peer-review-app-b7d39",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "peer-review-app-b7d39.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "572934185654",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:572934185654:web:d3e1af1ee7dbde1efafc17"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);

export default app;

