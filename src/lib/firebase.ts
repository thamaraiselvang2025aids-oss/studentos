import { initializeApp, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";
import { initializeFirestore, type Firestore } from "firebase/firestore";
import firebaseConfig from "../../firebase-applet-config.json";

const config = {
  ...firebaseConfig,
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || firebaseConfig.apiKey,
};

let app: FirebaseApp | null = null;
let auth: Auth = { currentUser: null } as unknown as Auth;
let db: Firestore = null as unknown as Firestore;

if (config.apiKey) {
  try {
    app = initializeApp(config);
    auth = getAuth(app);
    db = initializeFirestore(app, {}, config.firestoreDatabaseId);
  } catch (err) {
    console.warn("Firebase initialization failed:", err);
  }
} else {
  console.warn("Firebase apiKey is missing. Running without Firebase Auth/Firestore.");
}

export { auth, db };


