import EnquiryForm from '../components/EnquiryForm.jsx';
import { Link } from 'react-router-dom';
import PageKicker from '../components/PageKicker.jsx';
import Reveal from '../components/Reveal.jsx';
import { learningTracks } from '../data/learningTracks.js';

const fields = [
  { name: 'name', label: 'Your name', required: true, placeholder: 'Full name', autoComplete: 'name' },
  { name: 'phone', label: 'Phone number', type: 'tel', inputMode: 'tel', required: true, pattern: '[+]?[0-9][0-9 ]{5,18}[0-9]', placeholder: '+91 98765 43210', autoComplete: 'tel' },
  { name: 'email', label: 'Email', type: 'email', required: true, placeholder: 'you@example.com', autoComplete: 'email' },
  { name: 'qualification', label: 'Qualification', required: true, placeholder: 'Your qualification' },
  { name: 'subjects', label: 'Subjects / skills', required: true, placeholder: 'What do you teach?' },
  { name: 'learnerLevels', label: 'Learner levels you’re comfortable teaching', required: false, placeholder: 'e.g. Class 5–8, senior school' },
  { name: 'experience', label: 'Experience', required: true, placeholder: 'e.g. 3 years' },
  { name: 'location', label: 'Preferred location', required: true, placeholder: 'e.g. Bhubaneswar' },
  { name: 'mode', label: 'Teaching mode', type: 'select', required: true, options: ['At home', 'Online', 'Open to either'] },
  { name: 'availability', label: 'Availability', required: true, wide: true, placeholder: 'Days and times that work for you' },
];

export default function BecomeTutor() {
  return (
    <section className="tutor-section">
      <div className="section-shell">
        <div className="tutor-grid">
          <Reveal className="tutor-copy">
            <PageKicker number="06" light>For teachers & tutors</PageKicker>
            <h1 className="section-heading">Your knowledge can <span>move someone forward.</span></h1>
            <p>Tell us what you teach, where you’re based and what kind of opportunity you’re looking for. We’d love to learn more about you.</p>
            <div className="tutor-note"><span>✦</span> Independent educators and experienced teachers are welcome to introduce themselves.</div>
            <div className="tutor-photo">
              <img src="/images/tutor-student-04.jpg" alt="A learner writing notes while meeting with a tutor online" loading="lazy" />
              <span>Share your subject expertise and preferred teaching setup.</span>
            </div>
          </Reveal>
          <EnquiryForm
            formId="become-tutor"
            fields={fields}
            buttonLabel="Introduce yourself"
            buttonClass="button-orange"
            privacy="Your details are not stored or sent from this preview. A submission destination must be configured first."
          />
        </div>
        <div className="tutor-steps">
          <div className="tutor-steps-heading"><span className="story-label">YOUR INTRODUCTION</span><h2>A few details help us understand your teaching.</h2></div>
          <div className="tutor-step-grid">
            <article className="tutor-step animated-card"><span>01</span><h3>Describe your expertise</h3><p>Include your subjects, qualifications and the learner levels you’re comfortable teaching.</p></article>
            <article className="tutor-step animated-card"><span>02</span><h3>Share your preferences</h3><p>Let us know your location, availability and whether you prefer in-person or online lessons.</p></article>
            <article className="tutor-step animated-card"><span>03</span><h3>Discuss arrangements</h3><p>Before accepting an opportunity, confirm responsibilities, schedule and fees directly.</p></article>
          </div>
          <p className="tutor-process-note">The introduction form is a preview and does not send or store your details yet. Opportunities and next steps must be confirmed by First Bench.</p>
        </div>
        <section className="tutor-track-section" aria-labelledby="tutor-track-title">
          <div className="tutor-track-heading">
            <div><span className="story-label">TOPICS TO INCLUDE IN YOUR INTRODUCTION</span><h2 id="tutor-track-title">What would you like to teach?</h2></div>
            <p>These proposed learning tracks can help you describe your subjects, learner levels or interests. They are not confirmed openings.</p>
          </div>
          <div className="tutor-track-grid">
            {learningTracks.map((track) => (
              <article className="tutor-track-card animated-card" key={track.name}>
                <span>{track.category}</span>
                <h3>{track.name}</h3>
                <p>{track.stage}</p>
              </article>
            ))}
          </div>
          <Link className="inline-link" to="/programs">See the full proposed track list <span aria-hidden="true">→</span></Link>
        </section>
      </div>
    </section>
  );
}
