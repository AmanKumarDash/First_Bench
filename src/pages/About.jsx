import { Link } from 'react-router-dom';
import AudienceSwitcher from '../components/AudienceSwitcher.jsx';
import BrandPillars from '../components/BrandPillars.jsx';
import PageKicker from '../components/PageKicker.jsx';
import Reveal from '../components/Reveal.jsx';

const values = [
  ['01 / PERSONAL', 'Made for the learner', 'Learning support shaped around each student’s goals, pace and questions.'],
  ['02 / THOUGHTFUL', 'People before process', 'We start with listening—then help families and educators take the next step.'],
  ['03 / AMBITIOUS', 'Progress with purpose', 'Because confidence today can open up a world of possibility tomorrow.'],
];

export default function About() {
  return (
    <section className="section-shell intro-section about-page">
      <PageKicker number="01">A little about us</PageKicker>
      <div className="intro-grid">
        <Reveal as="h1" className="section-heading">Good learning starts with <span>the right connection.</span></Reveal>
        <Reveal className="intro-copy">
          <p>
            First Bench is an education service bringing students, parents and independent
            educators closer together. We believe great teaching is personal—and every learner
            deserves support that meets them where they are.
          </p>
          <p>
            We’re building our roots in Bhubaneswar, Odisha, with a simple purpose: help learners
            grow in confidence, one meaningful lesson at a time.
          </p>
          <Link className="inline-link" to="/services">Get to know our approach <span aria-hidden="true">→</span></Link>
        </Reveal>
      </div>
      <div className="values-row">
        {values.map(([label, title, description]) => (
          <Reveal as="article" className="value-card animated-card" key={label}>
            <span className="value-index">{label}</span>
            <h2>{title}</h2>
            <p>{description}</p>
          </Reveal>
        ))}
      </div>
      <BrandPillars />
      <AudienceSwitcher />
      <div className="about-story-grid">
        <Reveal className="about-story-copy">
          <span className="story-label">A MORE HUMAN WAY TO LEARN</span>
          <h2>Listen first. Then find a useful next step.</h2>
          <p>Families know their learners best. We want the first conversation to make space for the subject, the goals, the preferred way to learn and the practical details that shape a good fit.</p>
          <p>First Bench is growing from Bhubaneswar, Odisha. As services develop, we’ll share confirmed details about availability and the way each option works.</p>
          <Link className="inline-link" to="/contact">Ask us a question <span aria-hidden="true">→</span></Link>
        </Reveal>
        <Reveal className="about-story-image">
          <img src="/images/learning-together.jpg" alt="Educators sharing ideas around a table" loading="lazy" />
          <span>Curiosity grows when people learn together.</span>
        </Reveal>
      </div>
      <div className="approach-section">
        <div className="approach-heading">
          <div><span className="story-label">WHAT TO EXPECT</span><h2>A thoughtful beginning, step by step.</h2></div>
          <p>Clear expectations help families and educators decide what’s right for them.</p>
        </div>
        <div className="approach-grid">
          <article className="approach-card animated-card"><span>01</span><h3>Tell us the context</h3><p>Share the subject, learning goals, location and preferred teaching mode that matter to you.</p></article>
          <article className="approach-card animated-card"><span>02</span><h3>Explore the options</h3><p>Use an enquiry to start a conversation. Availability and arrangements need to be confirmed directly.</p></article>
          <article className="approach-card animated-card"><span>03</span><h3>Agree on a plan</h3><p>Before lessons begin, discuss expectations, timing, fees and communication with the tutor.</p></article>
        </div>
      </div>
      <div className="about-purpose">
        <article><span>OUR PURPOSE</span><h2>Make quality learning support feel closer and more personal.</h2></article>
        <article><span>OUR VISION</span><p>A learning community where every student can find the encouragement to grow—and every educator has space to make a difference.</p></article>
        <Link className="button button-primary" to="/find-tutor">Take your next step <span aria-hidden="true">→</span></Link>
      </div>
    </section>
  );
}
