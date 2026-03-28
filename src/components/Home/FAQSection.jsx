import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const faqs = [
     { q: "WHEN DOES SYS_HACK OPERATION COMMENCE?", a: "The mainframe opens at 18:00 on Friday. Encrypted access codes will be distributed exactly 24 hours prior to all cleared operatives." },
     { q: "WHAT ARE THE CLEARANCE REQUIREMENTS?", a: "None. We accept street hackers, corporate architects, and rogue designers. You may operate solo or form a syndicate of up to 4 members." },
     { q: "DO I NEED TO INFILTRATE IN-PERSON?", a: "This is a hybrid deployment framework. You can jack into our servers remotely from anywhere on the grid, or join us physically at the Central Hub." },
     { q: "IS PROGRAMMING KNOWLEDGE MANDATORY?", a: "Negative. A successful heist requires diverse skillsets: UI/UX designers, hardware manipulators, data weavers, and visionaries are all essential." },
     { q: "WHO RETAINS IP OWNERSHIP?", a: "You do. Your syndicate retains 100% ownership of any protocols or algorithms synthesized during the 48-hour window." },
];

const FAQSection = () => {
     const [open, setOpen] = useState(null);
     const sectionRef = useRef(null);

     useEffect(() => {
          const items = sectionRef.current.querySelectorAll('.faq-item');
          gsap.fromTo(items,
               { y: 50, opacity: 0 },
               {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.1,
                    ease: "power2.out",
                    scrollTrigger: {
                         trigger: sectionRef.current,
                         start: 'top 80%'
                    }
               }
          );
     }, []);

     return (
          <section ref={sectionRef} style={{ padding: '120px 5%', minHeight: '80vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative', zIndex: 1, maxWidth: '900px', margin: '0 auto', width: '100%' }}>
               <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '60px', justifyContent: 'center' }}>
                    <h2 className="text-gradient" style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', margin: 0, textAlign: 'center' }}>DATA_QUERY // FAQ</h2>
               </div>

               <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    {faqs.map((faq, i) => (
                         <div key={i} className="glass-panel faq-item" style={{ overflow: 'hidden', transition: 'all 0.4s cubic-bezier(0.25, 1, 0.5, 1)', border: open === i ? '1px solid var(--color-neon-cyan)' : 'var(--glass-border)', boxShadow: open === i ? 'var(--glow-cyan)' : 'none' }}>
                              <button
                                   onClick={() => setOpen(open === i ? null : i)}
                                   style={{ width: '100%', padding: '25px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: open === i ? 'rgba(0, 243, 255, 0.05)' : 'transparent', textAlign: 'left', outline: 'none' }}
                              >
                                   <h3 style={{ fontSize: '1.2rem', fontFamily: 'var(--font-heading)', color: open === i ? 'var(--color-neon-cyan)' : 'var(--color-text-main)', transition: 'color 0.3s', margin: 0, padding: 0, letterSpacing: '1px' }}>{faq.q}</h3>
                                   <span style={{ fontSize: '1.8rem', fontFamily: 'var(--font-heading)', color: open === i ? 'var(--color-neon-purple)' : 'var(--color-neon-cyan)', transform: open === i ? 'rotate(45deg)' : 'none', transition: 'all 0.4s cubic-bezier(0.25, 1, 0.5, 1)', textShadow: open === i ? 'var(--glow-purple)' : 'none' }}>+</span>
                              </button>
                              <div style={{ maxHeight: open === i ? '200px' : '0', padding: open === i ? '0 30px 25px 30px' : '0 30px', opacity: open === i ? 1 : 0, transition: 'all 0.4s cubic-bezier(0.25, 1, 0.5, 1)' }}>
                                   <div style={{ height: '1px', width: '100%', background: 'rgba(0, 243, 255, 0.2)', marginBottom: '15px' }}></div>
                                   <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.8', margin: 0, fontSize: '1.1rem' }}>{faq.a}</p>
                              </div>
                         </div>
                    ))}
               </div>
          </section>
     );
};

export default FAQSection;
