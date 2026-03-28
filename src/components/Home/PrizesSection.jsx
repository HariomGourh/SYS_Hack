import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PrizesSection = () => {
     const containerRef = useRef(null);
     const auraRef = useRef(null);

     useEffect(() => {
          const cards = containerRef.current.querySelectorAll('.prize-card');
          gsap.fromTo(cards,
               { y: 150, opacity: 0, scale: 0.8 },
               {
                    y: 0,
                    opacity: 1,
                    scale: 1,
                    duration: 1.2,
                    stagger: 0.2,
                    ease: 'power3.out',
                    scrollTrigger: {
                         trigger: containerRef.current,
                         start: 'top 75%'
                    }
               }
          );

          // Aura pulse for the center card
          gsap.to(auraRef.current, {
               scale: 1.1,
               opacity: 0.8,
               duration: 2,
               repeat: -1,
               yoyo: true,
               ease: 'sine.inOut'
          });
     }, []);

     return (
          <section ref={containerRef} style={{ padding: '120px 5%', minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative', zIndex: 1 }}>
               <h2 className="text-gradient" style={{ fontSize: 'clamp(3rem, 5vw, 4.5rem)', marginBottom: '40px', textAlign: 'center' }}>BOUNTY_POOL</h2>
               <p style={{ textAlign: 'center', color: 'var(--color-text-muted)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto 60px', letterSpacing: '1px' }}>
                    Retrieve the data core. Extract the bounty.
                    Only the elite will survive the final evaluation.
               </p>

               <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: '30px', marginTop: '20px', position: 'relative' }}>

                    {/* Aura Background for 1st Place */}
                    <div ref={auraRef} style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(255, 215, 0, 0.15) 0%, transparent 70%)', zIndex: 0, pointerEvents: 'none' }}></div>

                    {/* 2nd Place */}
                    <div className="glass-panel prize-card" style={{ width: '300px', height: '380px', padding: '40px 30px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', borderTop: '3px solid silver', background: 'linear-gradient(180deg, rgba(192,192,192,0.05) 0%, rgba(0,0,0,0.8) 100%)', zIndex: 1, transition: 'transform 0.3s' }} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-10px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                         <h3 style={{ fontSize: '1.5rem', color: 'silver', fontFamily: 'var(--font-heading)', letterSpacing: '4px' }}>ACCESS: TIER 2</h3>
                         <div style={{ fontSize: '3.5rem', color: '#fff', margin: '30px 0', textShadow: '0 0 20px rgba(192,192,192,0.5)', fontFamily: 'var(--font-heading)', fontWeight: 700 }}>$15K</div>
                         <p style={{ color: 'var(--color-text-muted)', textAlign: 'center', letterSpacing: '1px' }}>+ Elite Hardware Rig<br />+ Private API Keys</p>
                    </div>

                    {/* 1st Place */}
                    <div className="glass-panel prize-card" style={{ width: '350px', height: '450px', padding: '40px 30px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', borderTop: '4px solid gold', boxShadow: '0 0 40px rgba(255, 215, 0, 0.2), inset 0 0 20px rgba(255, 215, 0, 0.05)', background: 'linear-gradient(180deg, rgba(255,215,0,0.05) 0%, rgba(0,0,0,0.9) 100%)', position: 'relative', zIndex: 2, transform: 'scale(1.05)' }}>
                         <div style={{ position: 'absolute', top: '-15px', background: 'gold', color: '#000', padding: '5px 30px', fontFamily: 'var(--font-heading)', fontWeight: 'bold', fontSize: '0.9rem', letterSpacing: '3px', boxShadow: '0 0 20px gold' }}>APEX_ACCESS</div>
                         <h3 style={{ fontSize: '2rem', color: 'gold', fontFamily: 'var(--font-heading)', letterSpacing: '4px', textShadow: '0 0 10px rgba(255,215,0,0.5)' }}>TIER 1</h3>
                         <div style={{ fontSize: '5rem', color: '#fff', margin: '30px 0', textShadow: '0 0 30px rgba(255,215,0,0.8), 0 0 60px rgba(255,215,0,0.4)', fontFamily: 'var(--font-heading)', fontWeight: 700 }}>$25K</div>
                         <p style={{ color: 'var(--color-text-main)', textAlign: 'center', letterSpacing: '1px' }}>+ Master Control Sandbox<br />+ Venture Backing</p>
                    </div>

                    {/* 3rd Place */}
                    <div className="glass-panel prize-card" style={{ width: '300px', height: '380px', padding: '40px 30px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', borderTop: '3px solid #cd7f32', background: 'linear-gradient(180deg, rgba(205,127,50,0.05) 0%, rgba(0,0,0,0.8) 100%)', zIndex: 1, transition: 'transform 0.3s' }} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-10px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                         <h3 style={{ fontSize: '1.5rem', color: '#cd7f32', fontFamily: 'var(--font-heading)', letterSpacing: '4px' }}>ACCESS: TIER 3</h3>
                         <div style={{ fontSize: '3.5rem', color: '#fff', margin: '30px 0', textShadow: '0 0 20px rgba(205,127,50,0.5)', fontFamily: 'var(--font-heading)', fontWeight: 700 }}>$10K</div>
                         <p style={{ color: 'var(--color-text-muted)', textAlign: 'center', letterSpacing: '1px' }}>+ Cloud Infrastructure<br />+ Premium Subs</p>
                    </div>
               </div>
          </section>
     );
};

export default PrizesSection;
