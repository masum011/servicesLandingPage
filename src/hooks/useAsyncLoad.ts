import {useEffect, useRef, useState} from 'react';

export function useAsyncLoad(triggerKey: string, delayMs = 240, skipInitial = false): boolean {
  const [isLoading, setIsLoading] = useState(!skipInitial);
  const initialKeyRef = useRef(triggerKey);
  const hasChangedRef = useRef(false);

  useEffect(() => {
    if (triggerKey !== initialKeyRef.current) {
      hasChangedRef.current = true;
    }

    if (skipInitial && !hasChangedRef.current) {
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    const timer = window.setTimeout(() => {
      setIsLoading(false);
    }, delayMs);

    return () => window.clearTimeout(timer);
  }, [triggerKey, delayMs, skipInitial]);

  return isLoading;
}
