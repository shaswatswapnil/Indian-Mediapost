'use client';

import { useEffect, useState } from 'react';

const timeZone = 'Asia/Kolkata';

/** Current date and time in New Delhi. Filled in after load, since the page itself is prebuilt. */
export function LiveClock({ className }: { className?: string }) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className={className}>
      <p className="min-h-5 text-sm font-bold tabular-nums">
        {now && (
          <>
            {now.toLocaleTimeString('en-GB', { timeZone })}{' '}
            <span className="font-normal text-muted-foreground">New Delhi</span>
          </>
        )}
      </p>
      <p className="min-h-4 text-xs text-muted-foreground">
        {now?.toLocaleDateString('en-GB', { timeZone, weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
      </p>
    </div>
  );
}
