import React from 'react';
import './Hero.css';

interface HeroProps {
  id: string;
  setActiveSection: (section: string) => void;
}

const Hero: React.FC<HeroProps> = ({ id, setActiveSection }) => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  return (
    <section id={id} className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-title">
            Welcome to My Spiritual Journey
          </h1>
          <p className="hero-subtitle">
            A collection of music, videos, writings, and moments from my work as a singing spiritual leader
          </p>
          <div className="hero-buttons">
            <button 
              className="btn btn-primary"
              onClick={() => scrollToSection('music')}
            >
              Listen to Music
            </button>
            <button 
              className="btn btn-secondary"
              onClick={() => scrollToSection('about')}
            >
              Learn More
            </button>
          </div>
        </div>
        <div className="hero-image">
          <div className="hero-placeholder">
            <span>Your Photo Here</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
