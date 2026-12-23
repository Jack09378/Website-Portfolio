import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

export const appId = globalThis.__app_id || 'default-app-id';

let firebaseApp = null;
let auth = null;
let db = null;

try {
  if (globalThis.__firebase_config) {
    const firebaseConfig =
      typeof globalThis.__firebase_config === 'string'
        ? JSON.parse(globalThis.__firebase_config)
        : globalThis.__firebase_config;

    firebaseApp = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
    auth = getAuth(firebaseApp);
    db = getFirestore(firebaseApp);
  }
} catch (error) {
  console.warn('Firebase initialization skipped or failed:', error);
}

export { auth, db };
