import React, { useState } from 'react';
import './MusicSection.css';

interface MusicSectionProps {
  id: string;
  setActiveSection: (section: string) => void;
}

interface AudioTrack {
  id: string;
  title: string;
  description: string;
  duration: string;
  file: string;
}

const MusicSection: React.FC<MusicSectionProps> = ({ id, setActiveSection }) => {
  const [currentTrack, setCurrentTrack] = useState<AudioTrack | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // Sample audio tracks - replace with your actual audio files
  const audioTracks: AudioTrack[] = [
    {
      id: '1',
      title: 'Sacred Hymn',
      description: 'A beautiful spiritual hymn for worship',
      duration: '3:45',
      file: '/audio/sacred-hymn.mp3'
    },
    {
      id: '2',
      title: 'Morning Prayer',
      description: 'A peaceful morning prayer song',
      duration: '4:12',
      file: '/audio/morning-prayer.mp3'
    },
    {
      id: '3',
      title: 'Healing Song',
      description: 'A song of healing and comfort',
      duration: '5:30',
      file: '/audio/healing-song.mp3'
    }
  ];

  const playTrack = (track: AudioTrack) => {
    setCurrentTrack(track);
    setIsPlaying(true);
    // Audio playback logic would go here
  };

  const pauseTrack = () => {
    setIsPlaying(false);
    // Audio pause logic would go here
  };

  return (
    <section id={id} className="music-section">
      <div className="container">
        <h2 className="section-title">Music</h2>
        <p className="section-subtitle">
          Listen to my spiritual music and hymns
        </p>
        
        <div className="music-grid">
          {audioTracks.map((track) => (
            <div key={track.id} className="music-card">
              <div className="music-card-content">
                <h3 className="track-title">{track.title}</h3>
                <p className="track-description">{track.description}</p>
                <div className="track-duration">{track.duration}</div>
                <button 
                  className="play-button"
                  onClick={() => playTrack(track)}
                >
                  ▶️ Play
                </button>
              </div>
            </div>
          ))}
        </div>

        {currentTrack && (
          <div className="audio-player">
            <div className="player-info">
              <h4>Now Playing: {currentTrack.title}</h4>
              <p>{currentTrack.description}</p>
            </div>
            <div className="player-controls">
              <button 
                className="control-button"
                onClick={isPlaying ? pauseTrack : () => playTrack(currentTrack)}
              >
                {isPlaying ? '⏸️' : '▶️'}
              </button>
              <div className="progress-bar">
                <div className="progress"></div>
              </div>
              <span className="time">0:00 / {currentTrack.duration}</span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default MusicSection;
