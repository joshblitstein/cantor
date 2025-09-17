import React, { useState } from 'react';
import './WritingSection.css';

interface WritingSectionProps {
  id: string;
  setActiveSection: (section: string) => void;
}

interface Writing {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  category: string;
  readTime: string;
}

const WritingSection: React.FC<WritingSectionProps> = ({ id, setActiveSection }) => {
  const [selectedWriting, setSelectedWriting] = useState<Writing | null>(null);

  // Sample writings - replace with your actual content
  const writings: Writing[] = [
    {
      id: '1',
      title: 'The Power of Sacred Music',
      excerpt: 'How music can transform our spiritual experience and bring us closer to the divine...',
      content: 'Sacred music has always held a special place in spiritual practice. Throughout history, different cultures have used music as a bridge between the earthly and the divine. In my experience as a spiritual leader, I have witnessed firsthand how the right melody, harmony, and rhythm can open hearts and minds to receive spiritual messages...',
      date: '2024-01-15',
      category: 'Reflection',
      readTime: '5 min read'
    },
    {
      id: '2',
      title: 'Building Community Through Worship',
      excerpt: 'The importance of creating inclusive and welcoming worship spaces for all members of our community...',
      content: 'Community is at the heart of spiritual life. When we gather together in worship, we create something greater than the sum of our individual parts. As a spiritual leader, I have learned that the most powerful worship experiences happen when everyone feels valued, heard, and included...',
      date: '2024-01-08',
      category: 'Community',
      readTime: '7 min read'
    },
    {
      id: '3',
      title: 'Finding Your Voice in Service',
      excerpt: 'Personal journey of discovering my calling and how others can find their own path to service...',
      content: 'My journey to becoming a spiritual leader was not a straight path. It involved many moments of doubt, questioning, and searching. But through prayer, reflection, and the guidance of mentors, I gradually discovered that my voice and my heart were meant to serve others in their spiritual journeys...',
      date: '2024-01-01',
      category: 'Personal',
      readTime: '6 min read'
    },
    {
      id: '4',
      title: 'The Art of Spiritual Leadership',
      excerpt: 'What it means to lead with compassion, wisdom, and humility in today\'s world...',
      content: 'Spiritual leadership is not about power or authority. It\'s about service, compassion, and walking alongside others on their spiritual journey. True leadership comes from a place of humility and a genuine desire to help others grow in their faith and understanding...',
      date: '2023-12-20',
      category: 'Leadership',
      readTime: '8 min read'
    }
  ];

  const openWriting = (writing: Writing) => {
    setSelectedWriting(writing);
  };

  const closeWriting = () => {
    setSelectedWriting(null);
  };

  return (
    <section id={id} className="writing-section">
      <div className="container">
        <h2 className="section-title">Writing</h2>
        <p className="section-subtitle">
          Thoughts, reflections, and insights from my spiritual journey
        </p>
        
        <div className="writings-grid">
          {writings.map((writing) => (
            <article key={writing.id} className="writing-card" onClick={() => openWriting(writing)}>
              <div className="writing-header">
                <span className="writing-category">{writing.category}</span>
                <span className="writing-date">{new Date(writing.date).toLocaleDateString()}</span>
              </div>
              <h3 className="writing-title">{writing.title}</h3>
              <p className="writing-excerpt">{writing.excerpt}</p>
              <div className="writing-footer">
                <span className="read-time">{writing.readTime}</span>
                <button className="read-more">Read More →</button>
              </div>
            </article>
          ))}
        </div>

        {selectedWriting && (
          <div className="writing-modal" onClick={closeWriting}>
            <div className="writing-modal-content" onClick={(e) => e.stopPropagation()}>
              <button className="close-button" onClick={closeWriting}>×</button>
              <div className="modal-header">
                <span className="modal-category">{selectedWriting.category}</span>
                <span className="modal-date">{new Date(selectedWriting.date).toLocaleDateString()}</span>
              </div>
              <h2 className="modal-title">{selectedWriting.title}</h2>
              <div className="modal-content">
                <p>{selectedWriting.content}</p>
              </div>
              <div className="modal-footer">
                <span className="modal-read-time">{selectedWriting.readTime}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default WritingSection;
