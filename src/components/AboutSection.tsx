import React from 'react';
import './AboutSection.css';

interface AboutSectionProps {
  id: string;
  setActiveSection: (section: string) => void;
}

const AboutSection: React.FC<AboutSectionProps> = ({ id, setActiveSection }) => {
  return (
    <section id={id} className="about-section">
      <div className="container">
        <div className="about-content">
          <div className="about-text">
            <h2 className="section-title">About Me</h2>
            <p className="about-description">
              I am a dedicated spiritual leader with a passion for music, community, and service. 
              For over a decade, I have been blessed to serve as a singing spiritual leader, 
              guiding congregations through worship, ceremony, and spiritual growth.
            </p>
            <p className="about-description">
              My journey began with a deep calling to use my voice and musical gifts in service 
              to others. Through years of study, prayer, and practice, I have developed a unique 
              approach to spiritual leadership that combines traditional wisdom with contemporary 
              understanding.
            </p>
            <p className="about-description">
              I believe that music has the power to heal, inspire, and bring people together. 
              Whether leading a Sunday service, performing at a wedding, or working with community 
              groups, I strive to create meaningful experiences that touch hearts and souls.
            </p>
            
            <div className="about-highlights">
              <div className="highlight">
                <h4>🎵 Musical Ministry</h4>
                <p>Leading worship through sacred music and hymns</p>
              </div>
              <div className="highlight">
                <h4>🤝 Community Building</h4>
                <p>Fostering connections and spiritual growth in communities</p>
              </div>
              <div className="highlight">
                <h4>📚 Spiritual Guidance</h4>
                <p>Providing counsel and support on spiritual journeys</p>
              </div>
              <div className="highlight">
                <h4>✍️ Writing & Reflection</h4>
                <p>Sharing insights and wisdom through written word</p>
              </div>
            </div>
          </div>
          
          <div className="about-image">
            <div className="image-placeholder">
              <span>Your Professional Photo</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
