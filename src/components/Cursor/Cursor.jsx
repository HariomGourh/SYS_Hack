import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './Cursor.css';

const Cursor = () => {
     const dotRef = useRef(null);
     const ringRef = useRef(null);

     useEffect(() => {
          // Hide default cursor globally
          document.body.style.cursor = 'none';

          // Track mouse position
          const onMouseMove = (e) => {
               // Dot follows instantly
               gsap.to(dotRef.current, {
                    x: e.clientX,
                    y: e.clientY,
                    duration: 0,
               });

               // Ring follows with slight lag
               gsap.to(ringRef.current, {
                    x: e.clientX,
                    y: e.clientY,
                    duration: 0.15,
                    ease: 'power2.out',
               });
          };

          // Hover effects on clickable elements
          const handleMouseOver = (e) => {
               if (
                    e.target.tagName.toLowerCase() === 'a' ||
                    e.target.tagName.toLowerCase() === 'button' ||
                    e.target.closest('a') !== null ||
                    e.target.closest('button') !== null
               ) {
                    gsap.to(dotRef.current, { scale: 0, duration: 0.2 });
                    gsap.to(ringRef.current, { scale: 1.5, backgroundColor: 'rgba(0, 243, 255, 0.1)', duration: 0.2 });
               }
          };

          const handleMouseOut = (e) => {
               if (
                    e.target.tagName.toLowerCase() === 'a' ||
                    e.target.tagName.toLowerCase() === 'button' ||
                    e.target.closest('a') !== null ||
                    e.target.closest('button') !== null
               ) {
                    gsap.to(dotRef.current, { scale: 1, duration: 0.2 });
                    gsap.to(ringRef.current, { scale: 1, backgroundColor: 'transparent', duration: 0.2 });
               }
          };

          window.addEventListener('mousemove', onMouseMove);
          document.addEventListener('mouseover', handleMouseOver);
          document.addEventListener('mouseout', handleMouseOut);

          return () => {
               document.body.style.cursor = 'auto';
               window.removeEventListener('mousemove', onMouseMove);
               document.removeEventListener('mouseover', handleMouseOver);
               document.removeEventListener('mouseout', handleMouseOut);
          };
     }, []);

     return (
          <>
               <div className="cursor-dot" ref={dotRef}></div>
               <div className="cursor-ring" ref={ringRef}></div>
          </>
     );
};

export default Cursor;
