import { initializeApp, getApps, getApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import {
  initializeFirestore,
  getFirestore,
  collection,
  addDoc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp
} from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyALc15uFB9K2a_6FrQNWq1Xltlu7YwH4-Q",
  authDomain: "weddingc24-22fe6.firebaseapp.com",
  projectId: "weddingc24-22fe6",
  storageBucket: "weddingc24-22fe6.firebasestorage.app",
  messagingSenderId: "335834878715",
  appId: "1:335834878715:web:7fad2668f29bc70553965e",
  measurementId: "G-BB101FH20Z"
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

let db;
try {
  db = initializeFirestore(app, {
    experimentalAutoDetectLongPolling: true
  });
} catch {
  db = getFirestore(app);
}

let analytics = null;
if (typeof window !== "undefined") {
  isSupported()
    .then((supported) => {
      if (supported) {
        analytics = getAnalytics(app);
      }
    })
    .catch(() => {});
}

export {
  db,
  analytics,
  collection,
  addDoc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp
};
export default app;
