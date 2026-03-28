import React from 'react';
import './GlitchText.css';

const GlitchText = ({ text, as: Component = 'h1', className = '', style = {}, ...props }) => {
     return (
          <Component className={`glitch-text ${className}`} data-text={text} style={style} {...props}>
               {text}
          </Component>
     );
};

export default GlitchText;
