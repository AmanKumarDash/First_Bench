import { Link, useSearchParams } from 'react-router-dom';
import EnquiryForm from '../components/EnquiryForm.jsx';
import PageKicker from '../components/PageKicker.jsx';
import Reveal from '../components/Reveal.jsx';
import { learningTrackNames, learningTracks } from '../data/learningTracks.js';

const fields = [
  { name: 'name', label: 'Parent / student name', required: true, placeholder: 'Your name', autoComplete: 'name' },
  { name: 'phone', label: 'Phone number', type: 'tel', inputMode: 'tel', required: true, pattern: '[+]?[0-9][0-9 ]{5,18}[0-9]', placeholder: '+91 98765 43210', autoComplete: 'tel' },
  { name: 'email', label: 'Email', type: 'email', required: false, placeholder: 'you@example.com', autoComplete: 'email' },
  { name: 'level', label: 'Student class / level', required: true, placeholder: 'e.g. Class 8, CBSE' },
  { name: 'subjects', label: 'Subject(s)', required: true, placeholder: 'e.g. Mathematics, Science' },
  { name: 'track', label: 'Learning track to discuss', type: 'select', required: false, options: learningTrackNames },
  { name: 'location', label: 'Preferred location', required: true, placeholder: 'e.g. Patia, Bhubaneswar' },
  { name: 'mode', label: 'Teaching mode', type: 'select', required: true, options: ['At home', 'Online', 'Open to either'] },
  { name: 'message', label: 'Anything else we should know?', type: 'textarea', required: false, wide: true, placeholder: 'Learning goals, preferred timings, or other details' },
];

export default function FindTutor() {
  const [searchParams] = useSearchParams();
  const trackFromUrl = searchParams.get('track');
  const selectedTrack = learningTrackNames.includes(trackFromUrl) ? trackFromUrl : '';
  const enquiryFields = fields.map((field) => (
    field.name === 'track' ? { ...field, defaultValue: selectedTrack } : field
  ));

  return (
    <section className="enquiry-section section-shell">
      <PageKicker number="05">For students & parents</PageKicker>
      <div className="enquiry-grid">
        <Reveal className="enquiry-copy">
          <h1 className="section-heading">Let’s find the <span>right fit.</span></h1>
          <p>Tell us a little about the student and what kind of support you’re looking for. We’ll use these details only to understand your enquiry.</p>
          {selectedTrack && <p className="track-prefill">You picked <strong>{selectedTrack}</strong>. You can change it in the form.</p>}
          <div className="privacy-note"><span aria-hidden="true">◉</span><p>Your information is private. The form is a preview and does not send or store your details yet.</p></div>
        </Reveal>
        <EnquiryForm
          formId="find-tutor"
          fields={enquiryFields}
          buttonLabel="Send an enquiry"
          privacy="Your details are not sent or stored from this preview. An enquiry destination must be configured first."
        />
      </div>
      <div className="learner-support-grid">
        <Reveal className="learner-photo">
          <img src="/images/tutor-student-01.jpg" alt="A teacher calmly guiding young learners through a reading activity" loading="lazy" />
          <span>Good support begins with listening.</span>
        </Reveal>
        <Reveal className="learner-support-copy">
          <span className="story-label">HELP US UNDERSTAND THE LEARNER</span>
          <h2>What would make learning feel easier?</h2>
          <p>Every useful detail helps you describe the kind of support you have in mind. You can start with one subject or one goal; it’s fine if the plan is still taking shape.</p>
          <div className="learner-prompt-grid">
            <article className="learner-prompt animated-card"><span>01</span><h3>Learning goals</h3><p>What would the student like to understand or practise?</p></article>
            <article className="learner-prompt animated-card"><span>02</span><h3>Learning preferences</h3><p>What pace, teaching mode or schedule could feel comfortable?</p></article>
            <article className="learner-prompt animated-card"><span>03</span><h3>Practical details</h3><p>Which class level, subjects and location should a tutor know?</p></article>
          </div>
          <p className="content-note">This enquiry form is a preview only. It does not submit or store personal information.</p>
        </Reveal>
      </div>
      <section className="track-stage-section" aria-labelledby="track-stage-title">
        <div className="track-stage-heading">
          <div>
            <span className="story-label">PROPOSED LEARNING STAGES</span>
            <h2 id="track-stage-title">Not sure where to start?</h2>
          </div>
          <p>Choose a draft track to prefill the enquiry. Class stages and availability still need to be confirmed.</p>
        </div>
        <div className="track-stage-links">
          {learningTracks.map((track) => (
            <Link className="track-stage-link animated-card" key={track.name} to={`/find-tutor?track=${encodeURIComponent(track.name)}`}>
              <span>{track.stage}</span>
              <strong>{track.name}</strong>
              <span className="track-stage-arrow" aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </section>
    </section>
  );
}
