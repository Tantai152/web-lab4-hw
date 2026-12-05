import { useCallback, useEffect, useRef, useState } from 'react';

const API_BASE = 'http://localhost:5000';

export function formatDuration(totalSeconds) {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return [hours, minutes, seconds]
    .map((unit) => String(unit).padStart(2, '0'))
    .join(':');
}

export default function useAppealSlaTimer(deadlineMs) {
  const offsetRef = useRef(0);
  const [serverOffsetMs, setServerOffsetMs] = useState(0);
  const [remainingSeconds, setRemainingSeconds] = useState(() =>
    Math.max(0, Math.floor((deadlineMs - Date.now()) / 1000)),
  );
  const [resyncCount, setResyncCount] = useState(0);
  const [lastResyncAt, setLastResyncAt] = useState(null);

  const computeRemaining = useCallback(
    () => Math.max(0, Math.floor((deadlineMs - (Date.now() + offsetRef.current)) / 1000)),
    [deadlineMs],
  );

  const resyncTimerWithServer = useCallback(async () => {
    let offset = offsetRef.current;

    try {
      const res = await fetch(`${API_BASE}/api/server-time`, { cache: 'no-store' });

      if (res.ok) {
        const { serverTime } = await res.json();

        if (typeof serverTime === 'number') {
          offset = serverTime - Date.now();
        }
      }
    } catch {
      // Backend offline: the absolute local clock still keeps the countdown zero-drift.
    }

    offsetRef.current = offset;
    setServerOffsetMs(offset);
    setRemainingSeconds(computeRemaining());
    setResyncCount((count) => count + 1);
    setLastResyncAt(Date.now());
  }, [computeRemaining]);

  useEffect(() => {
    setRemainingSeconds(computeRemaining());

    const interval = setInterval(() => {
      setRemainingSeconds(computeRemaining());
    }, 1000);

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        resyncTimerWithServer();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      clearInterval(interval);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [computeRemaining, resyncTimerWithServer]);

  return {
    remainingSeconds,
    formattedRemaining: formatDuration(remainingSeconds),
    resyncCount,
    lastResyncAt,
    serverOffsetMs,
    isExpired: remainingSeconds <= 0,
    resyncTimerWithServer,
  };
}
