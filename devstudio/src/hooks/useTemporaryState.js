import { useState, useEffect, useCallback, useRef } from 'react';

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
