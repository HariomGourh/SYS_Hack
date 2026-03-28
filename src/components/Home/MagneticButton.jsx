import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';

const MagneticButton = ({ children, className, onClick, style, ...props }) => {
     const buttonRef = useRef(null);

     useEffect(() => {
          const btn = buttonRef.current;

          // Magnetic Pull on Hover
          const xTo = gsap.quickTo(btn, "x", { duration: 1, ease: "elastic.out(1, 0.3)" });
          const yTo = gsap.quickTo(btn, "y", { duration: 1, ease: "elastic.out(1, 0.3)" });

          const handleMouseMove = (e) => {
               const { clientX, clientY } = e;
               const { height, width, left, top } = btn.getBoundingClientRect();
               const x = clientX - (left + width / 2);
               const y = clientY - (top + height / 2);
               // Move 40% towards the mouse
               xTo(x * 0.4);
               yTo(y * 0.4);
          };

          const handleMouseLeave = () => {
               xTo(0);
               yTo(0);
          };

          btn.addEventListener("mousemove", handleMouseMove);
          btn.addEventListener("mouseleave", handleMouseLeave);

          return () => {
               btn.removeEventListener("mousemove", handleMouseMove);
               btn.removeEventListener("mouseleave", handleMouseLeave);
          };
     }, []);

     const createRipple = (event) => {
          const button = buttonRef.current;
          const circle = document.createElement("span");
          const diameter = Math.max(button.clientWidth, button.clientHeight);
          const radius = diameter / 2;

          const rect = button.getBoundingClientRect();
          circle.style.width = circle.style.height = `${diameter}px`;
          circle.style.left = `${event.clientX - rect.left - radius}px`;
          circle.style.top = `${event.clientY - rect.top - radius}px`;
          circle.classList.add("ripple");

          const ripple = button.getElementsByClassName("ripple")[0];
          if (ripple) ripple.remove();

          button.appendChild(circle);
          if (onClick) onClick(event);
     };

     return (
          <button
               ref={buttonRef}
               className={className}
               onMouseDown={createRipple}
               style={{ position: 'relative', overflow: 'hidden', ...style }}
               {...props}
          >
               <span style={{ position: 'relative', zIndex: 1, pointerEvents: 'none' }}>{children}</span>
          </button>
     );
};

export default MagneticButton;
