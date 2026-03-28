import React, { useState, useEffect } from 'react';

const Countdown = ({ targetDate = new Date('2026-10-31T18:00:00Z').getTime() }) => {
     const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

     useEffect(() => {
          const interval = setInterval(() => {
               const now = new Date().getTime();
               const difference = targetDate - now;

               if (difference > 0) {
                    setTimeLeft({
                         days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                         hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
                         minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
                         seconds: Math.floor((difference % (1000 * 60)) / 1000),
                    });
               }
          }, 1000);

          return () => clearInterval(interval);
     }, [targetDate]);

     return (
          <div className="glass-panel" style={{ display: 'flex', gap: '20px', padding: '15px 30px', fontFamily: 'var(--font-heading)', color: 'var(--color-text-main)', marginTop: '30px', justifyContent: 'center' }}>
               <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <span style={{ fontSize: '2rem', color: 'var(--color-neon-cyan)', textShadow: 'var(--glow-cyan)' }}>{String(timeLeft.days).padStart(2, '0')}</span>
                    <span style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', letterSpacing: '2px' }}>DAYS</span>
               </div>
               <span style={{ fontSize: '2rem', color: 'var(--color-text-muted)', alignSelf: 'flex-start', lineHeight: 1.2 }}>:</span>
               <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <span style={{ fontSize: '2rem', color: 'var(--color-neon-cyan)', textShadow: 'var(--glow-cyan)' }}>{String(timeLeft.hours).padStart(2, '0')}</span>
                    <span style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', letterSpacing: '2px' }}>HRS</span>
               </div>
               <span style={{ fontSize: '2rem', color: 'var(--color-text-muted)', alignSelf: 'flex-start', lineHeight: 1.2 }}>:</span>
               <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <span style={{ fontSize: '2rem', color: 'var(--color-neon-cyan)', textShadow: 'var(--glow-cyan)' }}>{String(timeLeft.minutes).padStart(2, '0')}</span>
                    <span style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', letterSpacing: '2px' }}>MIN</span>
               </div>
               <span style={{ fontSize: '2rem', color: 'var(--color-text-muted)', alignSelf: 'flex-start', lineHeight: 1.2 }}>:</span>
               <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <span style={{ fontSize: '2rem', color: 'var(--color-neon-pink)', textShadow: '0 0 15px rgba(255,0,85,0.8)' }}>{String(timeLeft.seconds).padStart(2, '0')}</span>
                    <span style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', letterSpacing: '2px' }}>SEC</span>
               </div>
          </div>
     );
};

export default Countdown;
