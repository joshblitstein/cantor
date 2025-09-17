import React, { useState } from 'react';
import './App.css';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import MusicSection from './components/MusicSection';
import VideoSection from './components/VideoSection';
import WorkPhotos from './components/WorkPhotos';
import WritingSection from './components/WritingSection';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';

function App() {
  const [activeSection, setActiveSection] = useState('home');

  return (
    <div className="App">
      <Navigation activeSection={activeSection} setActiveSection={setActiveSection} />
      <main>
        <Hero id="home" setActiveSection={setActiveSection} />
        <MusicSection id="music" setActiveSection={setActiveSection} />
        <VideoSection id="videos" setActiveSection={setActiveSection} />
        <WorkPhotos id="work" setActiveSection={setActiveSection} />
        <WritingSection id="writing" setActiveSection={setActiveSection} />
        <AboutSection id="about" setActiveSection={setActiveSection} />
        <ContactSection id="contact" setActiveSection={setActiveSection} />
      </main>
    </div>
  );
}

export default App;
