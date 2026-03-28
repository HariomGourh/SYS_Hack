import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './ContactSection.css';
import { Mail, MapPin, Phone, Github, Twitter, Linkedin } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const ContactSection = () => {
     const containerRef = useRef(null);
     const panelRef = useRef(null);

     useEffect(() => {
          if (!panelRef.current || !containerRef.current) return;

          // Cinematic Blur-to-Sharp Scroll Reveal
          gsap.fromTo(panelRef.current,
               { y: 100, opacity: 0, scale: 0.95, filter: 'blur(20px)' },
               {
                    y: 0,
                    opacity: 1,
                    scale: 1,
                    filter: 'blur(0px)',
                    duration: 1.5,
                    ease: 'power4.out',
                    scrollTrigger: {
                         trigger: containerRef.current,
                         start: 'top 75%'
                    }
               }
          );

          // Form Stagger
          const formElements = panelRef.current.querySelectorAll('.form-group');
          if (formElements.length > 0) {
               gsap.fromTo(formElements,
                    { x: 30, opacity: 0 },
                    {
                         x: 0, opacity: 1,
                         duration: 0.8,
                         stagger: 0.1,
                         ease: 'power3.out',
                         scrollTrigger: {
                              trigger: panelRef.current,
                              start: 'top 60%'
                         }
                    }
               );
          }

     }, []);

     return (
          <section ref={containerRef} className="contact-container" id="contact">
               <div className="contact-scanline"></div>

               <div ref={panelRef} className="contact-glass-panel">

                    {/* Left Column: Info & Lore */}
                    <div className="contact-left">
                         <h2 className="contact-title glitch-hover-trigger">
                              CONTACT_TERMINAL
                              <span className="contact-typing-cursor"></span>
                         </h2>
                         <p className="contact-subtitle">Establish secure connection with command center</p>

                         <div className="contact-info-list">
                              <div className="contact-info-item">
                                   <div className="contact-icon-box"><Mail size={24} /></div>
                                   <div className="contact-text">
                                        <div>SECURE_COMM_CHANNEL</div>
                                        <span>root@syshack.2026</span>
                                   </div>
                              </div>

                              <div className="contact-info-item">
                                   <div className="contact-icon-box" style={{ color: 'var(--color-neon-purple)', borderColor: 'rgba(188,19,254,0.3)', boxShadow: '0 0 15px rgba(188,19,254,0.1)' }}>
                                        <MapPin size={24} />
                                   </div>
                                   <div className="contact-text">
                                        <div>PHYSICAL_EXTRACTION_POINT</div>
                                        <span>Sector 7G, Neo-Tokyo Grid</span>
                                   </div>
                              </div>

                              <div className="contact-info-item">
                                   <div className="contact-icon-box" style={{ color: 'var(--color-neon-pink)', borderColor: 'rgba(255,0,85,0.3)', boxShadow: '0 0 15px rgba(255,0,85,0.1)' }}>
                                        <Phone size={24} />
                                   </div>
                                   <div className="contact-text">
                                        <div>EMERGENCY_OVERRIDE</div>
                                        <span>+00 (101) 884-2026</span>
                                   </div>
                              </div>
                         </div>

                         <div style={{ color: 'var(--color-text-muted)', fontFamily: 'var(--font-heading)', fontSize: '0.9rem', marginBottom: '15px' }}>TRANSMISSION_NODES</div>
                         <div className="social-grid">
                              <div className="social-btn"><Github size={20} /></div>
                              <div className="social-btn"><Twitter size={20} /></div>
                              <div className="social-btn"><Linkedin size={20} /></div>
                         </div>
                    </div>

                    {/* Right Column: Registration Form */}
                    <div className="contact-right">
                         <form className="contact-form" onSubmit={(e) => e.preventDefault()}>

                              <div className="form-group">
                                   <input type="text" className="form-input" required />
                                   <label className="form-label">OPERATIVE_NAME</label>
                              </div>

                              <div className="form-group">
                                   <input type="email" className="form-input" required />
                                   <label className="form-label">SECURE_EMAIL</label>
                              </div>

                              <div className="form-group">
                                   <input type="text" className="form-input pink-focus" required />
                                   <label className="form-label">SYNDICATE_NAME (TEAM)</label>
                              </div>

                              <div className="form-group">
                                   <select className="form-input" required defaultValue="" style={{ paddingLeft: '5px' }}>
                                        <option value="" disabled hidden></option>
                                        <option value="alpha">ALPHA // DECENTRALIZED</option>
                                        <option value="beta">BETA // SENTIENT SYSTEMS</option>
                                        <option value="gamma">GAMMA // INFRASTRUCTURE BREACH</option>
                                   </select>
                                   <label className="form-label" style={{ top: '-10px', fontSize: '0.85rem', color: 'var(--color-neon-cyan)' }}>TARGET_VECTOR</label>
                              </div>

                              <div className="form-group">
                                   <textarea className="form-input" required rows="2"></textarea>
                                   <label className="form-label">TRANSMIT_MESSAGE</label>
                              </div>

                              <div className="submit-btn-container">
                                   <button className="submit-btn" type="submit">TRANSMIT_DATA</button>
                              </div>

                         </form>
                    </div>

               </div>
          </section>
     );
};

export default ContactSection;
