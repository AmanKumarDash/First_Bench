import { Link } from 'react-router-dom';
import PageKicker from '../components/PageKicker.jsx';
import Reveal from '../components/Reveal.jsx';

const programs = [
  ['01', 'One-to-one subject support', 'Focused time for questions, practice and understanding.', 'Bring a subject, topic or upcoming learning goal to discuss.'],
  ['02', 'Learning foundations', 'Build confidence and strengthen the basics at your pace.', 'Share which concepts feel unclear and what the learner has already tried.'],
  ['03', 'Ongoing academic guidance', 'Steady support to help learners stay on track.', 'Think about a routine and schedule that can work consistently.'],
];

export default function Programs() {
  return (
    <section className="section-shell programs-section programs-page">
      <PageKicker number="03">Learning, your way</PageKicker>
      <div className="programs-grid">
        <Reveal className="programs-copy">
          <h1 className="section-heading">A learning plan should fit <span>real life.</span></h1>
          <p>Every student’s story is different. Start with a conversation and tell us what would help—subject support, a confidence boost, or a more consistent study routine.</p>
          <Link className="button button-light" to="/find-tutor">Explore your options <span aria-hidden="true">→</span></Link>
        </Reveal>
        <div className="program-list">
          {programs.map(([number, title, description, startingPoint]) => (
            <Reveal as="article" className="animated-card" key={number}>
              <span className="program-tag">{number}</span>
              <div><h2>{title}</h2><p>{description}</p><small>{startingPoint}</small></div>
              <span className="program-arrow" aria-hidden="true">↗</span>
            </Reveal>
          ))}
        </div>
      </div>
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
      <p className="content-note">Program descriptions are illustrative; exact programs, eligibility and pricing will be confirmed by First Bench.</p>
    </section>
  );
}
