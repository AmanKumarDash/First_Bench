import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import PageKicker from '../components/PageKicker.jsx';
import Reveal from '../components/Reveal.jsx';
import { learningTracks, trackCategories } from '../data/learningTracks.js';

export default function Programs() {
  const [activeCategory, setActiveCategory] = useState(trackCategories[0]);
  const trackRailRef = useRef(null);
  const visibleTracks = activeCategory === trackCategories[0]
    ? learningTracks
    : learningTracks.filter((track) => track.category === activeCategory);

  function scrollTracks(direction) {
    const rail = trackRailRef.current;
    if (!rail) return;
    const firstCard = rail.querySelector('.track-card');
    const gap = Number.parseFloat(window.getComputedStyle(rail).columnGap) || 16;
    const cardWidth = firstCard ? firstCard.getBoundingClientRect().width : rail.clientWidth * 0.8;
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    rail.scrollBy({ left: direction * (cardWidth + gap), behavior });
  }

  function selectCategory(category) {
    setActiveCategory(category);
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    trackRailRef.current?.scrollTo({ left: 0, behavior });
  }

  return (
    <section className="section-shell programs-section programs-page">
      <PageKicker number="03">Learning, your way</PageKicker>
      <div className="programs-intro">
        <Reveal className="programs-copy">
          <h1 className="section-heading">Pick a path that feels like <span>your next move.</span></h1>
          <p>Every learner has a different starting point. Browse these draft learning tracks, then tell us what would help you most.</p>
          <Link className="button button-light" to="/find-tutor">Talk through your options <span aria-hidden="true">→</span></Link>
        </Reveal>
        <Reveal className="programs-side-note">
          <span className="programs-side-icon" aria-hidden="true">✦</span>
          <strong>Made for real learners</strong>
          <p>Pick a subject, a study habit or an upcoming goal. You don’t need to have the whole plan figured out before you start.</p>
          <span className="programs-note-doodle" aria-hidden="true">↗</span>
        </Reveal>
      </div>

      <section className="track-explorer" aria-labelledby="track-explorer-title">
        <div className="track-explorer-heading">
          <div>
            <span className="story-label">FIRST BENCH LEARNING TRACKS</span>
            <h2 id="track-explorer-title">What would you like to work on?</h2>
          </div>
          <div className="track-controls">
            <span>Swipe or use the arrows</span>
            <button type="button" aria-label="Previous learning track" onClick={() => scrollTracks(-1)}>←</button>
            <button type="button" aria-label="Next learning track" onClick={() => scrollTracks(1)}>→</button>
          </div>
        </div>
        <div className="track-filters" role="group" aria-label="Filter learning tracks">
          {trackCategories.map((category) => (
            <button
              type="button"
              key={category}
              aria-pressed={activeCategory === category}
              className={activeCategory === category ? 'is-selected' : ''}
              onClick={() => selectCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="track-rail" id="track-rail" ref={trackRailRef} tabIndex={0} role="region" aria-label="First Bench learning tracks">
          {visibleTracks.map((track, index) => (
            <Reveal as="article" className={`track-card animated-card track-card-${index % 4}`} key={track.name}>
              <div className="track-card-top">
                <span>{track.label}</span>
                <span className="track-card-star" aria-hidden="true">{index % 2 === 0 ? '✳' : '↗'}</span>
              </div>
              <span className="track-card-stage">{track.stage}</span>
              <p className="track-card-category">{track.category}</p>
              <h3>{track.name}</h3>
              <p className="track-card-description">{track.description}</p>
              <ul>
                {track.focus.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <div className="track-card-fee"><span>FEE PLAN</span><strong>Confirm directly</strong></div>
              <Link className="track-card-link" to={`/find-tutor?track=${encodeURIComponent(track.name)}`}>
                Ask about this track <span aria-hidden="true">↗</span>
              </Link>
            </Reveal>
          ))}
        </div>
        <p className="track-disclaimer">Track names, class stages and focus areas are proposed concepts, not confirmed batches or a service guarantee. Exact subjects, schedules, availability and fees must be confirmed by First Bench.</p>
      </section>

      <div className="program-fit-section">
        <Reveal className="program-fit-image">
          <img src="/images/tutor-student-02.jpg" alt="A teacher working through a lesson with a classroom of students" loading="lazy" />
          <span>Every good learning plan starts with a conversation.</span>
        </Reveal>
        <Reveal className="program-fit-copy">
          <span className="story-label">FIND A GOOD FIT</span>
          <h2>Make the first conversation count.</h2>
          <p>There’s no need to have everything figured out. A few details can help you describe what would be useful and what kind of support to explore.</p>
          <ul>
            <li>The subjects, class level or skills you want to focus on</li>
            <li>What feels challenging—and what is already going well</li>
            <li>Your preferred teaching mode, location and availability</li>
            <li>Any questions about lesson expectations or fees</li>
          </ul>
          <Link className="inline-link" to="/find-tutor">Share your learning goals <span aria-hidden="true">→</span></Link>
        </Reveal>
      </div>

      <section className="fee-planning-section" id="fee-planning" aria-labelledby="fee-planning-title">
        <div className="fee-planning-copy">
          <span className="story-label">A CLEAR START</span>
          <h2 id="fee-planning-title">Agree the details before lessons begin.</h2>
          <p>There are no published First Bench rate cards yet. Confirm the fee and lesson plan directly before making an arrangement.</p>
        </div>
        <div className="fee-factor-grid">
          <article className="fee-factor animated-card"><span>01</span><h3>Learning focus</h3><p>Subject, class level and what the learner wants to work on.</p></article>
          <article className="fee-factor animated-card"><span>02</span><h3>Lesson setup</h3><p>Preferred mode, location, session length and schedule.</p></article>
          <article className="fee-factor animated-card"><span>03</span><h3>Shared expectations</h3><p>Fees, communication and any materials agreed with the tutor.</p></article>
        </div>
        <Link className="inline-link" to="/find-tutor">Start a learning enquiry <span aria-hidden="true">→</span></Link>
      </section>
    </section>
  );
}
