import React from 'react';
import { useNavigate } from 'react-router-dom';
import './CSS/WelcomeScreen.css'; // your styles
// no need to import the image here

const WelcomeScreen = () => {
  const navigate = useNavigate();

  return (
    <div
      className="welcome-container"
      style={{
        backgroundImage: "url('/assets/welcomepage.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        height: '100vh',
        width: '100vw',
      }}
    >
      <img src="/assets/logo.jpg" alt="Logo" className="logo" />
      <h2 className="tagline">Shop with ease, your style we please!</h2>
      <button className="welcome-button" onClick={() => navigate('/login')}>
        Get Started
      </button>
    </div>
  );
};

export default WelcomeScreen;
