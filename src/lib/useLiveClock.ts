import { useEffect, useState } from 'react';

export function useLiveClock(timeZone = 'Asia/Kolkata') {
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    const format = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat('en-US', {
          timeZone,
          hour: 'numeric',
          minute: '2-digit',
          hour12: true,
        }).format(now);
        setTime(formatted);
      } catch {
        setTime('IST');
      }
    };

    format();
    const id = window.setInterval(format, 30_000);
    return () => window.clearInterval(id);
  }, [timeZone]);

  return time;
}
