import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import './TracksSection.css'; // Shared CSS

const TrackCard = ({ track, index }) => {
     const cardRef = useRef(null);

     useEffect(() => {
          // Only apply heavy JS logic if viewport allows fine hover tracking
          // But since it's a high-end showcase, we apply universally.
          const card = cardRef.current;

          // QuickTo instances for 60fps micro-interactions
          const cXTo = gsap.quickTo(card, "x", { duration: 0.6, ease: "power2.out" });
          const cYTo = gsap.quickTo(card, "y", { duration: 0.6, ease: "power2.out" });
          const rXTo = gsap.quickTo(card, "rotationX", { duration: 0.6, ease: "power2.out" });
          const rYTo = gsap.quickTo(card, "rotationY", { duration: 0.6, ease: "power2.out" });

          const handleMouseMove = (e) => {
               const rect = card.getBoundingClientRect();
               const centerX = rect.left + rect.width / 2;
               const centerY = rect.top + rect.height / 2;

               // Dynamic Spotlight (Flashlight)
               const localX = e.clientX - rect.left;
               const localY = e.clientY - rect.top;
               card.style.setProperty('--local-x', `${localX}px`);
               card.style.setProperty('--local-y', `${localY}px`);

               // 3D Tilt Math
               const tiltX = -((e.clientY - centerY) / (rect.height / 2)) * 12; // Subtle 12deg max tilt
               const tiltY = ((e.clientX - centerX) / (rect.width / 2)) * 12;

               // Magnetic Hover Match (Pulling towards cursor slightly)
               const magnetX = (e.clientX - centerX) * 0.15;
               const magnetY = (e.clientY - centerY) * 0.15;

               cXTo(magnetX);
               cYTo(magnetY);
               rXTo(tiltX);
               rYTo(tiltY);

               // Pause ambient float animation on interaction
               card.style.animationPlayState = 'paused';
          };

          const handleMouseLeave = () => {
               cXTo(0);
               cYTo(0);
               rXTo(0);
               rYTo(0);
               card.style.animationPlayState = 'running';
          };

          card.addEventListener('mousemove', handleMouseMove);
          card.addEventListener('mouseleave', handleMouseLeave);

          return () => {
               card.removeEventListener('mousemove', handleMouseMove);
               card.removeEventListener('mouseleave', handleMouseLeave);
          };
     }, []);

     const themeColor = `var(--color-neon-${track.color})`;
     const scaleClass = track.isFeatured ? "featured" : (index % 2 === 0 ? "small" : "standard");

     return (
          <div
               ref={cardRef}
               className={`premium-track-card track-reveal ${scaleClass}`}
               style={{ '--theme-color': themeColor, '--i': index }}
          >
               {/* 1. Background Layers */}
               <div className="card-bg-layer"></div>
               <div className="card-noise-layer"></div>

               {/* 2. Glows & Sweeps */}
               <div className="card-spotlight-layer"></div>
               <div className="card-animated-border"></div>
               <div className="card-light-sweep"></div>

               {/* 3. Micro Particles */}
               <div className="card-particles">
                    {[...Array(6)].map((_, i) => (
                         <div key={i} className="card-particle" style={{
                              left: `${Math.random() * 100}%`,
                              animationDelay: `${Math.random() * 5}s`,
                              animationDuration: `${3 + Math.random() * 2}s`
                         }}></div>
                    ))}
               </div>

               {/* 4. Content Layer (3D Translated) */}
               <div className="card-content-layer">

                    {/* Header Ribbon */}
                    <div className="card-top-bar">
                         <span className="card-id">{track.id}</span>
                         <div className="card-status-dot"></div>
                    </div>

                    {/* Titles */}
                    <div style={{ flexGrow: 1 }}>
                         <h3 className="card-title glitch-hover-trigger">
                              {track.title}<br />
                              <span className="card-subtitle">{track.subtitle}</span>
                         </h3>
                         <p className="card-desc">{track.desc}</p>
                    </div>

                    {/* Hover Data Line */}
                    <div className="card-data-container">
                         <div className="card-data-line"></div>
                    </div>

               </div>
          </div>
     );
};

export default TrackCard;
