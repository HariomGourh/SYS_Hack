import React, { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';
import './Preloader.css';

const Preloader = ({ onComplete }) => {
     const [progress, setProgress] = useState(0);
     const containerRef = useRef(null);

     useEffect(() => {
          let current = 0;

          // Simulating loading progress
          const interval = setInterval(() => {
               current += Math.floor(Math.random() * 15) + 5;

               if (current >= 100) {
                    current = 100;
                    setProgress(100);
                    clearInterval(interval);

                    // Start GSAP Exit Animation after a short delay
                    setTimeout(() => {
                         gsap.to(containerRef.current, {
                              yPercent: -100,
                              duration: 1.2,
                              ease: "power4.inOut",
                              onComplete: onComplete
                         });
                    }, 500);
               } else {
                    setProgress(current);
               }
          }, 100);

          return () => clearInterval(interval);
     }, [onComplete]);

     return (
          <div className="preloader" ref={containerRef}>
               <div className="preloader-content">
                    <h1 className="preloader-text">INITIALIZING...</h1>
                    <div className="preloader-counter">{progress}%</div>
                    <div className="preloader-bar-container">
                         <div
                              className="preloader-bar"
                              style={{ width: `${progress}%`, transition: 'width 0.1s linear' }}
                         ></div>
                    </div>
               </div>
          </div>
     );
};

export default Preloader;
