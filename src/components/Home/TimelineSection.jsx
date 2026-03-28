import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const schedule = [
     { time: 'T-00:00 // FRI 18:00', event: 'SYSTEM INITIALIZATION', status: 'Kickoff & Team formation.' },
     { time: 'T+02:00 // FRI 20:00', event: 'EXECUTION START', status: 'Hacking commences. Comm links open.' },
     { time: 'T+18:00 // SAT 12:00', event: 'MIDPOINT DIAGNOSTIC', status: 'Workshops & Mentor sync-ups.' },
     { time: 'T+38:00 // SUN 08:00', event: 'PROTOCOL FREEZE', status: 'Submissions closed. Pencils down.' },
     { time: 'T+40:00 // SUN 10:00', event: 'EVALUATION PHASE', status: 'Pitching to the master control.' },
     { time: 'T+46:00 // SUN 16:00', event: 'TERMINATION', status: 'Bounty distribution & closing sequence.' }
];

const TimelineSection = () => {
     const containerRef = useRef(null);

     useEffect(() => {
          const items = containerRef.current.querySelectorAll('.timeline-item');

          gsap.fromTo(items,
               { x: -50, opacity: 0 },
               {
                    x: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.2,
                    ease: "power2.out",
                    scrollTrigger: {
                         trigger: containerRef.current,
                         start: 'top 70%'
                    }
               }
          );
     }, []);

     return (
          <section ref={containerRef} style={{ padding: '120px 5%', minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative', zIndex: 1, maxWidth: '1000px', margin: '0 auto', width: '100%' }}>
               <h2 className="text-gradient" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', marginBottom: '80px' }}>OPERATIONS_TIMELINE</h2>
               <div style={{ position: 'relative', paddingLeft: '50px', borderLeft: '2px dashed rgba(0,243,255,0.3)' }}>
                    {schedule.map((item, i) => (
                         <div key={i} className="timeline-item" style={{ marginBottom: '60px', position: 'relative' }}>
                              <div style={{
                                   position: 'absolute',
                                   left: '-60px',
                                   top: '15px',
                                   width: '18px',
                                   height: '18px',
                                   borderRadius: '50%',
                                   background: 'var(--color-neon-cyan)',
                                   boxShadow: 'var(--glow-cyan)',
                                   animation: 'pulseGlow 2s infinite'
                              }}></div>
                              <div className="glass-panel" style={{ padding: '30px', borderLeft: '3px solid var(--color-neon-purple)', position: 'relative', overflow: 'visible' }}>
                                   <div style={{
                                        position: 'absolute',
                                        left: '-50px',
                                        top: '23px',
                                        width: '50px',
                                        height: '2px',
                                        background: 'rgba(0, 243, 255, 0.5)'
                                   }}></div>
                                   <div style={{ color: 'var(--color-neon-cyan)', fontFamily: 'var(--font-heading)', fontSize: '1rem', marginBottom: '10px', letterSpacing: '2px' }}>
                                        {item.time}
                                   </div>
                                   <h3 style={{ fontSize: '2rem', fontFamily: 'var(--font-heading)', letterSpacing: '1px', marginBottom: '10px' }}>{item.event}</h3>
                                   <p style={{ color: 'var(--color-text-muted)', fontSize: '1.1rem' }}>{item.status}</p>
                              </div>
                         </div>
                    ))}
               </div>
          </section>
     );
};

export default TimelineSection;
