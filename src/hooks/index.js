import { useCallback, useEffect, useRef, useState } from 'react';
import {
  onAuthStateChanged,
  signInAnonymously,
  signInWithCustomToken,
} from 'firebase/auth';
import { auth } from '../lib/firebase';

export function useFirebaseAuth() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (!auth) return undefined;

    const initializeAuth = async () => {
      try {
        if (globalThis.__initial_auth_token) {
          await signInWithCustomToken(auth, globalThis.__initial_auth_token);
        } else {
          await signInAnonymously(auth);
        }
      } catch (error) {
        console.warn('Firebase authentication failed:', error);
      }
    };

    initializeAuth();
    return onAuthStateChanged(auth, setUser);
  }, []);

  return user;
}

export function useBodyScrollLock(isLocked) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    if (isLocked) document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isLocked]);
}

export function useTemporaryState(duration) {
  const [isActive, setIsActive] = useState(false);
  const timeoutRef = useRef(null);

  const activate = useCallback(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsActive(true);
    timeoutRef.current = setTimeout(() => setIsActive(false), duration);
  }, [duration]);

  useEffect(() => () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  }, []);

  return [isActive, activate];
}
