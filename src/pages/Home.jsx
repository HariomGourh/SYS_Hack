import React, { useEffect, useRef, useState } from 'react';
import HeroScene from '../components/3D/HeroScene';
import AboutSection from '../components/Home/AboutSection';
import TracksSection from '../components/Home/TracksSection';
import TimelineSection from '../components/Home/TimelineSection';
import PrizesSection from '../components/Home/PrizesSection';
import FAQSection from '../components/Home/FAQSection';
import GlitchText from '../components/Home/GlitchText';
import Countdown from '../components/Home/Countdown';
import CyberRadar from '../components/Home/CyberRadar';
import MagneticButton from '../components/Home/MagneticButton';
import gsap from 'gsap';

const Home = () => {
     const heroContentRef = useRef(null);
     const flashRef = useRef(null);
     const [glitchTitle, setGlitchTitle] = useState("SYS_HACK 2026");

     useEffect(() => {
          // Flash distortion load
          gsap.to(flashRef.current, {
               opacity: 0,
               duration: 1.5,
               ease: "power4.out"
          });

          // Cinematic entry animation for hero: blur to sharp, scale down
          gsap.fromTo(heroContentRef.current.children,
               { y: 60, opacity: 0, scale: 1.1, filter: 'blur(15px)' },
               { y: 0, opacity: 1, scale: 1, filter: 'blur(0px)', duration: 1.5, delay: 0.2, stagger: 0.2, ease: "power4.out" }
          );

          // Random glitch flicker loop on heading
          const glitchInterval = setInterval(() => {
               if (Math.random() > 0.8) {
                    setGlitchTitle("S#$*HACK 2&26");
                    setTimeout(() => setGlitchTitle("SYS_HACK 2026"), 150);
               }
          }, 2000);

          return () => clearInterval(glitchInterval);
     }, []);

     return (
          <div className="page-container" style={{ position: 'relative' }}>
               <div ref={flashRef} className="flash-overlay" style={{ opacity: 1 }}></div>
               <CyberRadar />
               <HeroScene />

               <section className="hero-section" style={{ height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative', zIndex: 1, textAlign: 'center' }}>
                    <div ref={heroContentRef} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
                         <div style={{ padding: '6px 16px', border: '1px solid var(--color-neon-pink)', color: 'var(--color-neon-pink)', fontSize: '0.8rem', letterSpacing: '4px', marginBottom: '30px', fontFamily: 'var(--font-heading)', boxShadow: '0 0 15px rgba(255,0,85,0.4)', background: 'rgba(255,0,85,0.05)' }}>
                              SYSTEM ONLINE // V 2.0.26
                         </div>
                         <GlitchText
                              text={glitchTitle}
                              className="text-gradient"
                              style={{ fontSize: 'clamp(3rem, 10vw, 7rem)', marginBottom: '10px', textShadow: '0 0 40px rgba(0, 243, 255, 0.5)', lineHeight: 1.1 }}
                         />
                         <p style={{ fontSize: '1.4rem', color: 'var(--color-text-main)', maxWidth: '700px', letterSpacing: '3px', padding: '0 20px', textShadow: '0 4px 15px rgba(0,0,0,1)' }}>
                              NO RESTRICTIONS. NO LIMITS. OVERWRITE THE MAINFRAME.
                         </p>

                         <Countdown />

                         <MagneticButton className="cyber-button pulse" style={{ marginTop: '60px', padding: '20px 60px', fontSize: '1.2rem', backgroundColor: 'var(--glass-bg)', backdropFilter: 'var(--glass-blur)', border: '1px solid var(--color-neon-cyan)' }}>
                              INITIALIZE_SEQUENCE
                         </MagneticButton>
                    </div>
               </section>

               <AboutSection />
               <TracksSection />
               <TimelineSection />
               <PrizesSection />
               <FAQSection />

               {/* Footer spacer */}
               <div style={{ height: '120px' }}></div>
          </div>
     );
};

export default Home;
