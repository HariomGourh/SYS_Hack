import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const CyberRadar = () => {
     const radarRef = useRef(null);

     useEffect(() => {
          // We want the radar to follow the mouse with a smooth rubber-band lag effect
          const xTo = gsap.quickTo(radarRef.current, "x", { duration: 2, ease: "power3.out" });
          const yTo = gsap.quickTo(radarRef.current, "y", { duration: 2, ease: "power3.out" });

          const handleMouseMove = (e) => {
               xTo(e.clientX);
               yTo(e.clientY);
          };

          // Initial center position
          xTo(window.innerWidth / 2);
          yTo(window.innerHeight / 2);

          window.addEventListener('mousemove', handleMouseMove);
          return () => window.removeEventListener('mousemove', handleMouseMove);
     }, []);

     return (
          <div
               ref={radarRef}
               style={{
                    position: 'fixed',
                    top: 0, left: 0, // Base calculation origin
                    width: '600px', height: '600px',
                    transform: 'translate(-50%, -50%)',
                    pointerEvents: 'none',
                    zIndex: 0,
                    opacity: 0.15,
                    mixBlendMode: 'screen'
               }}
          >
               {/* Outer spinning ring */}
               <div style={{
                    position: 'absolute', width: '100%', height: '100%',
                    border: '1px solid var(--color-neon-cyan)', borderRadius: '50%',
                    animation: 'spin 10s linear infinite'
               }}>
                    {/* Radar sweep line */}
                    <div style={{ position: 'absolute', top: '50%', left: '50%', width: '50%', height: '1px', background: 'linear-gradient(90deg, transparent, var(--color-neon-cyan))', transformOrigin: 'left center' }}></div>
               </div>

               {/* Inner dotted ring */}
               <div style={{ position: 'absolute', top: '25%', left: '25%', width: '50%', height: '50%', border: '1px dashed var(--color-neon-purple)', borderRadius: '50%', animation: 'spin 15s linear infinite reverse' }}></div>

               {/* Core breathing center */}
               <div style={{ position: 'absolute', top: '40%', left: '40%', width: '20%', height: '20%', border: '2px solid var(--color-neon-pink)', borderRadius: '50%', boxShadow: '0 0 20px var(--color-neon-pink)', animation: 'pulseGlow 3s infinite' }}></div>
          </div>
     );
};

export default CyberRadar;
