import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './AboutSection.css';

gsap.registerPlugin(ScrollTrigger);

const AboutSection = () => {
     const containerRef = useRef(null);
     const leftColRef = useRef(null);
     const rightColRef = useRef(null);
     const bgGlowRef = useRef(null);
     const cardsRef = useRef([]);

     // Stats State
     const [hours, setHours] = useState(0);
     const [prize, setPrize] = useState(0);
     const [participants, setParticipants] = useState(0);

     // Typing State
     const fullText = "SYS_HACK 2026 is an extraction point for next-level innovation. We’re calling all sysadmins, neural net architects, and protocol breakers. You have precisely 48 hours to bypass legacy constraints, engineer the impossible, and deploy solutions that matter. The network is yours. Jack in.";
     const [displayedText, setDisplayedText] = useState("");

     useEffect(() => {
          // Parallax mouse glow tracking
          const xTo = gsap.quickTo(bgGlowRef.current, "x", { duration: 1, ease: "power3.out" });
          const yTo = gsap.quickTo(bgGlowRef.current, "y", { duration: 1, ease: "power3.out" });

          const handleGlobalMouseMove = (e) => {
               const rect = containerRef.current.getBoundingClientRect();
               const x = e.clientX - rect.left;
               const y = e.clientY - rect.top;
               xTo(x);
               yTo(y);
          };

          containerRef.current.addEventListener('mousemove', handleGlobalMouseMove);

          // Cinematic entry: Blur-to-sharp & Zoom-in on Scroll
          gsap.fromTo(containerRef.current,
               { filter: 'blur(15px)', scale: 0.95 },
               {
                    filter: 'blur(0px)',
                    scale: 1,
                    duration: 1.5,
                    ease: "power3.out",
                    scrollTrigger: {
                         trigger: containerRef.current,
                         start: "top 80%",
                    }
               }
          );

          // Left Col / Right Col Stagger Reveal
          gsap.fromTo([leftColRef.current, rightColRef.current],
               { y: 60, opacity: 0 },
               {
                    y: 0, opacity: 1,
                    stagger: 0.3,
                    duration: 1.2,
                    ease: "power4.out",
                    scrollTrigger: { trigger: containerRef.current, start: "top 70%" }
               }
          );

          // Dynamic Data Bars & Counters
          const counters = { h: 0, p: 0, part: 0 };
          gsap.to(counters, {
               h: 48, p: 50, part: 1000,
               duration: 2.5,
               ease: "power3.out",
               scrollTrigger: { trigger: leftColRef.current, start: 'top 65%' },
               onUpdate: () => {
                    setHours(Math.floor(counters.h));
                    setPrize(Math.floor(counters.p));
                    setParticipants(Math.floor(counters.part));
               }
          });

          // Expand Data Bars
          const bars = leftColRef.current.querySelectorAll('.stat-data-bar');
          gsap.to(bars, {
               width: '100%',
               duration: 1.5,
               delay: 0.5,
               stagger: 0.2,
               ease: "power3.out",
               scrollTrigger: { trigger: leftColRef.current, start: 'top 65%' }
          });

          // Typewriter effect
          gsap.to({}, {
               duration: 3,
               delay: 0.5,
               ease: "none",
               scrollTrigger: { trigger: leftColRef.current, start: 'top 65%' },
               onUpdate: function () {
                    const progress = this.progress();
                    const charsToShow = Math.floor(progress * fullText.length);
                    setDisplayedText(fullText.slice(0, charsToShow));
               }
          });

          // Magnetic Card Hover Logic
          const validCards = cardsRef.current.filter(Boolean);
          validCards.forEach((card) => {
               const cXTo = gsap.quickTo(card, "x", { duration: 0.8, ease: "elastic.out(1, 0.3)" });
               const cYTo = gsap.quickTo(card, "y", { duration: 0.8, ease: "elastic.out(1, 0.3)" });

               const handleCardMouseMove = (e) => {
                    const rect = card.getBoundingClientRect();
                    // Calculate distance from center of card
                    const x = e.clientX - (rect.left + rect.width / 2);
                    const y = e.clientY - (rect.top + rect.height / 2);

                    // Magnet strength: 20% pull
                    cXTo(x * 0.2);
                    cYTo(y * 0.2);

                    // Disable pure CSS float while magnetically pulled
                    card.style.animationPlayState = 'paused';
               };

               const handleCardMouseLeave = () => {
                    cXTo(0);
                    cYTo(0);
                    card.style.animationPlayState = 'running';
               };

               card.addEventListener('mousemove', handleCardMouseMove);
               card.addEventListener('mouseleave', handleCardMouseLeave);
          });

          return () => {
               containerRef.current?.removeEventListener('mousemove', handleGlobalMouseMove);
          };
     }, []);

     return (
          <section ref={containerRef} className="about-container">
               {/* Parallax Background Glow */}
               <div ref={bgGlowRef} className="about-bg-glow"></div>

               {/* Header */}
               <div className="section-header">
                    <h2 className="glitch-title">MISSION_BRIEFING</h2>
                    <p className="subtitle">Decrypting the future of innovation</p>
               </div>

               <div className="about-grid">

                    {/* Left Column: Terminal */}
                    <div ref={leftColRef} className="mission-terminal">
                         <div className="scan-line"></div>

                         <div className="terminal-header">
                              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                   <div className="terminal-dot"></div>
                                   <span style={{ color: 'var(--color-neon-cyan)', fontFamily: 'var(--font-heading)', letterSpacing: '3px', fontSize: '0.9rem' }}>SYSTEMS_ONLINE</span>
                              </div>
                              <div style={{ color: 'var(--color-text-muted)', fontFamily: 'var(--font-heading)', fontSize: '0.8rem' }}>ENCRYPTED</div>
                         </div>

                         <div className="stats-container">
                              <div ref={el => cardsRef.current[0] = el} className="stat-card" style={{ '--i': 1 }}>
                                   <h3 style={{ fontSize: '3.5rem', color: 'var(--color-neon-cyan)', textShadow: 'var(--glow-cyan)', margin: 0, fontFamily: 'var(--font-heading)' }}>{hours}H</h3>
                                   <p style={{ color: '#fff', fontSize: '0.9rem', letterSpacing: '2px', marginTop: '10px' }}>EXECUTION WINDOW</p>
                                   <div className="stat-data-bar"></div>
                              </div>

                              <div ref={el => cardsRef.current[1] = el} className="stat-card" style={{ '--i': 2 }}>
                                   <h3 style={{ fontSize: '3.5rem', color: 'var(--color-neon-purple)', textShadow: 'var(--glow-purple)', margin: 0, fontFamily: 'var(--font-heading)' }}>${prize}K</h3>
                                   <p style={{ color: '#fff', fontSize: '0.9rem', letterSpacing: '2px', marginTop: '10px' }}>TOTAL BOUNTY</p>
                                   <div className="stat-data-bar" style={{ background: 'var(--color-neon-purple)', boxShadow: '0 0 10px var(--color-neon-purple)' }}></div>
                              </div>

                              <div ref={el => cardsRef.current[2] = el} className="stat-card" style={{ '--i': 3 }}>
                                   <h3 style={{ fontSize: '3.5rem', color: 'var(--color-neon-pink)', textShadow: '0 0 15px rgba(255,0,85,0.8)', margin: 0, fontFamily: 'var(--font-heading)' }}>{participants}+</h3>
                                   <p style={{ color: '#fff', fontSize: '0.9rem', letterSpacing: '2px', marginTop: '10px' }}>OPERATIVES</p>
                                   <div className="stat-data-bar" style={{ background: 'var(--color-neon-pink)', boxShadow: '0 0 10px var(--color-neon-pink)' }}></div>
                              </div>
                         </div>

                         <div className="terminal-text-block">
                              <div style={{ padding: '20px', background: 'rgba(0,0,0,0.4)', borderRadius: '6px', borderLeft: '3px solid var(--color-neon-cyan)' }}>
                                   <div style={{ color: 'var(--color-neon-cyan)', opacity: 0.6, marginBottom: '10px', fontFamily: 'var(--font-heading)', fontSize: '0.8rem' }}>{'>'} INCOMING_TRANSMISSION</div>
                                   <p style={{ fontSize: '1.2rem', lineHeight: '1.8', color: 'var(--color-text-main)', margin: 0 }}>
                                        {displayedText}
                                        <span className="typing-cursor"></span>
                                   </p>
                              </div>
                         </div>
                    </div>

                    {/* Right Column: Holographic Visual */}
                    <div ref={rightColRef} className="holographic-container">
                         <div className="hologram-sphere">
                              <div className="hologram-core"></div>
                         </div>
                         <div className="hologram-ring"></div>
                         <div className="hologram-ring-2"></div>
                    </div>

               </div>
          </section>
     );
};

export default AboutSection;
