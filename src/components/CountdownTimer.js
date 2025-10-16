import React, { useState, useEffect } from 'react';

const CountdownTimer = ({ endTime, onExpire }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = endTime - now;

      if (distance < 0) {
        clearInterval(timer);
        onExpire?.();
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [endTime, onExpire]);

  return (
    <div className="flex items-center space-x-2 text-center">
      {timeLeft.days > 0 && (
        <div className="bg-red-600 text-white px-2 py-1 rounded text-sm font-bold">
          <div>{timeLeft.days}</div>
          <div className="text-xs">Days</div>
        </div>
      )}
      <div className="bg-red-600 text-white px-2 py-1 rounded text-sm font-bold">
        <div>{String(timeLeft.hours).padStart(2, '0')}</div>
        <div className="text-xs">Hours</div>
      </div>
      <div className="text-red-600 font-bold">:</div>
      <div className="bg-red-600 text-white px-2 py-1 rounded text-sm font-bold">
        <div>{String(timeLeft.minutes).padStart(2, '0')}</div>
        <div className="text-xs">Min</div>
      </div>
      <div className="text-red-600 font-bold">:</div>
      <div className="bg-red-600 text-white px-2 py-1 rounded text-sm font-bold">
        <div>{String(timeLeft.seconds).padStart(2, '0')}</div>
        <div className="text-xs">Sec</div>
      </div>
    </div>
  );
};

export default CountdownTimer;
