import React, { useState } from 'react';
import './VideoSection.css';

interface VideoSectionProps {
  id: string;
  setActiveSection: (section: string) => void;
}

interface VideoClip {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  videoUrl: string;
  duration: string;
}

const VideoSection: React.FC<VideoSectionProps> = ({ id, setActiveSection }) => {
  const [selectedVideo, setSelectedVideo] = useState<VideoClip | null>(null);

  // Sample video clips - replace with your actual video files
  const videoClips: VideoClip[] = [
    {
      id: '1',
      title: 'Sunday Service Performance',
      description: 'Leading worship during Sunday service',
      thumbnail: '/images/video-thumb-1.jpg',
      videoUrl: '/videos/sunday-service.mp4',
      duration: '8:30'
    },
    {
      id: '2',
      title: 'Wedding Ceremony',
      description: 'Singing at a beautiful wedding ceremony',
      thumbnail: '/images/video-thumb-2.jpg',
      videoUrl: '/videos/wedding-ceremony.mp4',
      duration: '5:15'
    },
    {
      id: '3',
      title: 'Community Choir',
      description: 'Leading the community choir rehearsal',
      thumbnail: '/images/video-thumb-3.jpg',
      videoUrl: '/videos/community-choir.mp4',
      duration: '12:45'
    },
    {
      id: '4',
      title: 'Spiritual Reflection',
      description: 'A moment of spiritual reflection and prayer',
      thumbnail: '/images/video-thumb-4.jpg',
      videoUrl: '/videos/spiritual-reflection.mp4',
      duration: '6:20'
    }
  ];

  const openVideo = (video: VideoClip) => {
    setSelectedVideo(video);
  };

  const closeVideo = () => {
    setSelectedVideo(null);
  };

  return (
    <section id={id} className="video-section">
      <div className="container">
        <h2 className="section-title">Videos</h2>
        <p className="section-subtitle">
          Watch clips from my spiritual leadership and performances
        </p>
        
        <div className="video-grid">
          {videoClips.map((video) => (
            <div key={video.id} className="video-card" onClick={() => openVideo(video)}>
              <div className="video-thumbnail">
                <div className="video-placeholder">
                  <span>📹</span>
                  <div className="play-overlay">
                    <div className="play-button">▶️</div>
                  </div>
                </div>
                <div className="video-duration">{video.duration}</div>
              </div>
              <div className="video-info">
                <h3 className="video-title">{video.title}</h3>
                <p className="video-description">{video.description}</p>
              </div>
            </div>
          ))}
        </div>

        {selectedVideo && (
          <div className="video-modal" onClick={closeVideo}>
            <div className="video-modal-content" onClick={(e) => e.stopPropagation()}>
              <button className="close-button" onClick={closeVideo}>×</button>
              <h3>{selectedVideo.title}</h3>
              <div className="video-player">
                <video controls>
                  <source src={selectedVideo.videoUrl} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
              <p className="video-modal-description">{selectedVideo.description}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default VideoSection;
