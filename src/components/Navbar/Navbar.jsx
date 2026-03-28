import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
     const [scrolled, setScrolled] = useState(false);

     useEffect(() => {
          const handleScroll = () => {
               setScrolled(window.scrollY > 50);
          };
          window.addEventListener('scroll', handleScroll);
          return () => window.removeEventListener('scroll', handleScroll);
     }, []);

     return (
          <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
               <div className="nav-brand">
                    <span className="text-gradient">SYS_HACK</span>
               </div>
               <ul className="nav-links">
                    <li><NavLink to="/" end>Home</NavLink></li>
                    <li><NavLink to="/about">About</NavLink></li>
                    <li><NavLink to="/tracks">Tracks</NavLink></li>
                    <li><NavLink to="/timeline">Timeline</NavLink></li>
                    <li><NavLink to="/contact">Contact</NavLink></li>
               </ul>
               <div className="nav-auth">
                    <NavLink to="/auth" className="auth-btn">_LOGIN</NavLink>
               </div>
          </nav>
     );
};

export default Navbar;
