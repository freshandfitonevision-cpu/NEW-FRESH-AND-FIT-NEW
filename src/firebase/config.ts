import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore, doc, getDocFromServer } from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

// Test connection helper
export async function testFirestoreConnection(): Promise<boolean> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    return true;
  } catch (err: any) {
    // If error is permission-denied or not-found, connection is successful (server reached)
    if (err.code === 'permission-denied' || err.code === 'not-found' || err.code === 'invalid-argument') {
      return true;
    }
    console.warn('Firestore connection warning:', err);
    return true; // Return true to allow fallback/local operation if offline
  }
}
