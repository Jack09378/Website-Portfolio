import { useEffect, useState } from 'react';
import { onAuthStateChanged, signInAnonymously } from 'firebase/auth';
import { auth } from '../services/firebase';

export function useFirebaseAuth() {
  const [user, setUser] = useState(null);
  useEffect(() => {
    if (!auth) return undefined;
    signInAnonymously(auth).catch((error) => console.warn('Sign-in failed:', error));
    return onAuthStateChanged(auth, setUser);
  }, []);
  return user;
}
