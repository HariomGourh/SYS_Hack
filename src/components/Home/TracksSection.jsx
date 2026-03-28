import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import TrackCard from './TrackCard';
import './TracksSection.css';

gsap.registerPlugin(ScrollTrigger);

const tracks = [
     { id: 'ALPHA', title: 'DECENTRALIZED', subtitle: 'PROTOCOLS', color: 'cyan', isFeatured: false, desc: "Construct trustless finance systems and unstoppable dApps bridging the old guard to the open grid." },
     { id: 'BETA', title: 'SENTIENT', subtitle: 'SYSTEMS', color: 'purple', isFeatured: true, desc: "Architect generative neural models and autonomous agents. Elevate pure logic into sentient orchestration." },
     { id: 'GAMMA', title: 'INFRASTRUCTURE', subtitle: 'BREACH', color: 'pink', isFeatured: false, desc: "Fortify critical network defenses or uncover zero-day exploits within foundational global subsystems." },
];

const TracksSection = () => {
     const containerRef = useRef(null);

     useEffect(() => {
          // Cinematic Blur-to-Sharp & Scale GSAP Scroll Reveal
          const cards = containerRef.current.querySelectorAll('.track-reveal');

          // Slight zoom in on scroll (parallax depth)
          gsap.fromTo(containerRef.current,
               { backgroundPosition: "50% 0%" },
               {
                    backgroundPosition: "50% 100%",
                    ease: "none",
                    scrollTrigger: {
                         trigger: containerRef.current,
                         start: "top bottom",
                         end: "bottom top",
                         scrub: true
                    }
               }
          );

          gsap.fromTo(cards,
               {
                    y: 150,
                    opacity: 0,
                    scale: 0.85,
                    filter: 'blur(20px)',
                    rotationX: 25
               },
               {
                    y: 0,
                    opacity: 1,
                    scale: 1,
                    rotationX: 0,
                    filter: 'blur(0px)',
                    duration: 1.6,
                    stagger: 0.25,
                    ease: "power4.out",
                    scrollTrigger: {
                         trigger: containerRef.current,
                         start: 'top 75%'
                    }
               }
          );
     }, []);

     return (
          <section ref={containerRef} className="premium-tracks-section">

               <div className="tracks-header">
                    <h2 className="glitch-title" style={{ fontSize: 'clamp(3rem, 5vw, 4.5rem)' }}>CORE_CHALLENGES</h2>
                    <p className="subtitle" style={{ fontSize: '1.2rem', marginTop: '10px' }}>Select your vector of infiltration</p>
               </div>

               <div className="premium-cards-grid">
                    {tracks.map((track, index) => (
                         <TrackCard key={track.id} track={track} index={index} />
                    ))}
               </div>

          </section>
     );
};

export default TracksSection;
