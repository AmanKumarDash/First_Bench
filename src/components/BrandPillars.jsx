import { useState } from 'react';
import { Link } from 'react-router-dom';

const pillars = [
  {
    label: '01 / OUR PURPOSE',
    title: 'Make the next learning step easier to find.',
    description: 'First Bench brings students, families and educators into a clearer conversation about learning goals, practical needs and possible support.',
    tags: ['Learner-first', 'Thoughtful guidance', 'Clear expectations'],
  },
  {
    label: '02 / WHAT FIRST BENCH MEANS',
    title: 'A place to begin with questions.',
    description: '“First Bench” is our reminder that every learner deserves room to ask, practise and build understanding at a pace that feels right for them.',
    tags: ['Questions welcome', 'Progress at your pace', 'A fresh start'],
  },
  {
    label: '03 / OUR VISION',
    title: 'A more connected learning community.',
    description: 'We hope to make it easier for learners and independent educators in Bhubaneswar to explore learning support and teaching opportunities.',
    tags: ['Students & families', 'Independent educators', 'Bhubaneswar'],
  },
  {
    label: '04 / OUR APPROACH',
    title: 'Listen, understand, then agree on a plan.',
    description: 'Start with the learner’s goals. Discuss teaching mode, availability and fees directly before any learning arrangement begins.',
    tags: ['Start with context', 'Discuss the details', 'Confirm together'],
  },
];

export default function BrandPillars() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activePillar = pillars[activeIndex];

  function movePillar(direction) {
    setActiveIndex((current) => (current + direction + pillars.length) % pillars.length);
  }

  return (
    <section className="brand-pillars-section" aria-labelledby="brand-pillars-title">
      <div className="brand-pillars-heading">
        <div>
          <span className="story-label">OUR DIRECTION</span>
          <h2 id="brand-pillars-title">The ideas at the heart of <span>First Bench.</span></h2>
        </div>
        <p>Our purpose, vision and approach—shared openly as First Bench grows.</p>
      </div>
      <div className="brand-pillar-tabs" role="group" aria-label="Explore First Bench principles">
        {pillars.map((pillar, index) => (
          <button
            type="button"
            key={pillar.label}
            aria-pressed={activeIndex === index}
            onClick={() => setActiveIndex(index)}
          >
            {pillar.label}
          </button>
        ))}
      </div>
      <article className="brand-pillar-card" aria-live="polite">
        <div className="brand-pillar-top">
          <span>{activePillar.label}</span>
          <div className="brand-pillar-controls">
            <button type="button" aria-label="Previous First Bench principle" onClick={() => movePillar(-1)}>←</button>
            <button type="button" aria-label="Next First Bench principle" onClick={() => movePillar(1)}>→</button>
          </div>
        </div>
        <h3>{activePillar.title}</h3>
        <p>{activePillar.description}</p>
        <div className="brand-pillar-tags">
          {activePillar.tags.map((tag) => <span key={tag}>{tag}</span>)}
        </div>
        <div className="brand-pillar-bottom">
          <span>{String(activeIndex + 1).padStart(2, '0')} / {String(pillars.length).padStart(2, '0')}</span>
          <Link to="/contact">Talk to First Bench <span aria-hidden="true">→</span></Link>
        </div>
      </article>
    </section>
  );
}
