import React from 'react';
import './Footer.css';
import { Home, Info, Map, Clock, Phone, User } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const Footer = () => {
     return (
          <footer className="footer-dock">
               <div className="dock-container">
                    <NavLink to="/" className="dock-item" end>
                         <Home size={24} />
                         <span className="dock-tooltip">Home</span>
                    </NavLink>
                    <NavLink to="/about" className="dock-item">
                         <Info size={24} />
                         <span className="dock-tooltip">About</span>
                    </NavLink>
                    <NavLink to="/tracks" className="dock-item">
                         <Map size={24} />
                         <span className="dock-tooltip">Tracks</span>
                    </NavLink>
                    <NavLink to="/timeline" className="dock-item">
                         <Clock size={24} />
                         <span className="dock-tooltip">Timeline</span>
                    </NavLink>
                    <NavLink to="/contact" className="dock-item">
                         <Phone size={24} />
                         <span className="dock-tooltip">Contact</span>
                    </NavLink>
                    <NavLink to="/auth" className="dock-item separator">
                         <User size={24} />
                         <span className="dock-tooltip">Login</span>
                    </NavLink>
               </div>
          </footer>
     );
};

export default Footer;
