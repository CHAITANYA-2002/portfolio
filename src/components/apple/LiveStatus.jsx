import { useEffect, useState } from 'react';

const formatter = new Intl.DateTimeFormat('en-IN', {
  hour: 'numeric',
  minute: '2-digit',
  hour12: true,
  timeZone: 'Asia/Kolkata',
});

const jaipurTime = () => formatter.format(new Date()).toUpperCase();

// "Open to work · Jaipur 4:12 PM IST" with a live clock and a pulsing dot.
const LiveStatus = () => {
  const [time, setTime] = useState(jaipurTime);

  useEffect(() => {
    const timer = window.setInterval(() => setTime(jaipurTime()), 20000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <span className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-[13px] text-[var(--a-soft)] backdrop-blur">
      <span className="a-live-dot" aria-hidden="true" />
      <span className="font-medium text-white">Open to new work</span>
      <span aria-hidden="true" className="text-white/25">·</span>
      <span>
        Jaipur <time className="tabular-nums">{time}</time> IST
      </span>
    </span>
  );
};

export default LiveStatus;
