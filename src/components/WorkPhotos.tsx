import React, { useState } from 'react';
import './WorkPhotos.css';

interface WorkPhotosProps {
  id: string;
  setActiveSection: (section: string) => void;
}

interface WorkPhoto {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
}

const WorkPhotos: React.FC<WorkPhotosProps> = ({ id, setActiveSection }) => {
  const [selectedPhoto, setSelectedPhoto] = useState<WorkPhoto | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Sample work photos - replace with your actual photos
  const workPhotos: WorkPhoto[] = [
    {
      id: '1',
      title: 'Leading Sunday Service',
      description: 'Conducting worship service at the main sanctuary',
      image: '/images/work-1.jpg',
      category: 'services'
    },
    {
      id: '2',
      title: 'Community Outreach',
      description: 'Working with the community during outreach programs',
      image: '/images/work-2.jpg',
      category: 'outreach'
    },
    {
      id: '3',
      title: 'Wedding Ceremony',
      description: 'Performing at a beautiful wedding ceremony',
      image: '/images/work-3.jpg',
      category: 'ceremonies'
    },
    {
      id: '4',
      title: 'Choir Rehearsal',
      description: 'Leading the community choir during rehearsal',
      image: '/images/work-4.jpg',
      category: 'music'
    },
    {
      id: '5',
      title: 'Prayer Meeting',
      description: 'Leading a prayer meeting with congregation',
      image: '/images/work-5.jpg',
      category: 'services'
    },
    {
      id: '6',
      title: 'Youth Ministry',
      description: 'Working with youth group members',
      image: '/images/work-6.jpg',
      category: 'outreach'
    }
  ];

  const categories = ['all', 'services', 'outreach', 'ceremonies', 'music'];
  const categoryLabels = {
    all: 'All Photos',
    services: 'Services',
    outreach: 'Outreach',
    ceremonies: 'Ceremonies',
    music: 'Music'
  };

  const filteredPhotos = selectedCategory === 'all' 
    ? workPhotos 
    : workPhotos.filter(photo => photo.category === selectedCategory);

  const openPhoto = (photo: WorkPhoto) => {
    setSelectedPhoto(photo);
  };

  const closePhoto = () => {
    setSelectedPhoto(null);
  };

  return (
    <section id={id} className="work-photos-section">
      <div className="container">
        <h2 className="section-title">Work Photos</h2>
        <p className="section-subtitle">
          Moments from my spiritual leadership journey
        </p>
        
        <div className="category-filter">
          {categories.map((category) => (
            <button
              key={category}
              className={`filter-button ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {categoryLabels[category as keyof typeof categoryLabels]}
            </button>
          ))}
        </div>

        <div className="photos-grid">
          {filteredPhotos.map((photo) => (
            <div key={photo.id} className="photo-card" onClick={() => openPhoto(photo)}>
              <div className="photo-placeholder">
                <span>📸</span>
                <div className="photo-overlay">
                  <h4>{photo.title}</h4>
                </div>
              </div>
              <div className="photo-info">
                <h3 className="photo-title">{photo.title}</h3>
                <p className="photo-description">{photo.description}</p>
              </div>
            </div>
          ))}
        </div>

        {selectedPhoto && (
          <div className="photo-modal" onClick={closePhoto}>
            <div className="photo-modal-content" onClick={(e) => e.stopPropagation()}>
              <button className="close-button" onClick={closePhoto}>×</button>
              <div className="modal-image">
                <div className="image-placeholder">
                  <span>📸</span>
                </div>
              </div>
              <div className="modal-info">
                <h3>{selectedPhoto.title}</h3>
                <p>{selectedPhoto.description}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default WorkPhotos;
