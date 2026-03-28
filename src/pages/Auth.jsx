import React from 'react';
import './Auth.css';

const Auth = () => {
     return (
          <div className="auth-page">
               <div className="glass-panel auth-container">
                    <h2 className="text-gradient">ACCESS_TERMINAL</h2>
                    <form className="auth-form" onSubmit={(e) => e.preventDefault()}>
                         <div className="input-group">
                              <input type="email" placeholder="USER_EMAIL" required />
                              <div className="input-line"></div>
                         </div>
                         <div className="input-group">
                              <input type="password" placeholder="PASSWORD" required />
                              <div className="input-line"></div>
                         </div>
                         <button type="submit" className="cyber-button">INITIALIZE_LOGIN</button>
                    </form>
                    <div className="auth-separator">OR</div>
                    <button className="cyber-button outline">CONNECT_WITH_GOOGLE</button>
               </div>
          </div>
     );
};

export default Auth;
