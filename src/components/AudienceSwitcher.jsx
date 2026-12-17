import { useState } from 'react';
import { Link } from 'react-router-dom';

const audienceContent = {
  families: {
    label: 'FOR STUDENTS & FAMILIES',
    title: 'Learning should start with the learner.',
    description: 'Bring the real questions, goals and practical details. Use them to shape a conversation about support that could fit.',
    reasons: [
      ['01', 'Start with what feels difficult', 'Talk through the subject, topic or study habit the learner wants help with.'],
      ['02', 'Choose a comfortable setup', 'Share whether in-person or online learning would suit your family better.'],
      ['03', 'Get clear on the details', 'Confirm timing, availability and fees with the tutor before lessons begin.'],
    ],
  },
  tutors: {
    label: 'FOR TUTORS & EDUCATORS',
    title: 'Bring your teaching style to the table.',
    description: 'Introduce your subjects, experience and the kind of teaching opportunity you hope to explore.',
    reasons: [
      ['01', 'Show what you teach', 'Describe your subjects, learning levels and relevant experience.'],
      ['02', 'Set your preferences', 'Share your location, availability and preferred teaching mode.'],
      ['03', 'Agree on expectations', 'Discuss responsibilities, schedule and fees before accepting an arrangement.'],
    ],
  },
};

export default function AudienceSwitcher({ context = 'about' }) {
  const [activeAudience, setActiveAudience] = useState('families');
  const activeContent = audienceContent[activeAudience];
  const isHome = context === 'home';
  const titleId = `audience-title-${context}`;

  return (
    <section className={`audience-section${isHome ? ' audience-section-home' : ''}`} aria-labelledby={titleId}>
      <div className="audience-heading">
        <div>
          <span className="story-label">{isHome ? 'STUDENTS, FAMILIES & EDUCATORS' : 'A BETTER FIT FOR EVERY SIDE OF THE BENCH'}</span>
          <h2 id={titleId}>
            {isHome ? <>Good support starts with <span>your goals.</span></> : <>What matters to <span>you?</span></>}
          </h2>
        </div>
        <div className="audience-switch" role="group" aria-label="Choose who you are">
          <button type="button" aria-pressed={activeAudience === 'families'} onClick={() => setActiveAudience('families')}>Student / family</button>
          <button type="button" aria-pressed={activeAudience === 'tutors'} onClick={() => setActiveAudience('tutors')}>Tutor / educator</button>
        </div>
      </div>
      <div className="audience-panel" key={`${context}-${activeAudience}`} aria-live="polite">
        <div className="audience-panel-copy">
          <span className="audience-panel-label">{activeContent.label}</span>
          <h3>{activeContent.title}</h3>
          <p>{activeContent.description}</p>
          <Link className="inline-link" to={activeAudience === 'families' ? '/find-tutor' : '/become-tutor'}>
            {activeAudience === 'families' ? 'Find learning support' : 'Introduce yourself'} <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="audience-reasons">
          {activeContent.reasons.map(([number, title, description]) => (
            <article className="audience-reason animated-card" key={number}>
              <span>{number}</span>
              <div><h4>{title}</h4><p>{description}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
