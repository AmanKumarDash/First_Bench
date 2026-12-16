import { Link } from 'react-router-dom';
import EnquiryForm from '../components/EnquiryForm.jsx';
import PageKicker from '../components/PageKicker.jsx';
import Reveal from '../components/Reveal.jsx';

const fields = [
  { name: 'name', label: 'Your name', required: true, placeholder: 'Full name', autoComplete: 'name' },
  { name: 'contact', label: 'Phone or email', required: true, placeholder: 'How can we reach you?' },
  { name: 'subject', label: 'What’s this about?', type: 'select', required: true, wide: true, options: ['Finding a tutor', 'Teaching with First Bench', 'General question'] },
  { name: 'message', label: 'Your message', type: 'textarea', required: true, wide: true, placeholder: 'How can we help?' },
];

export default function Contact() {
  return (
    <section className="contact-section contact-page">
      <div className="section-shell">
        <PageKicker number="08" light>Contact First Bench</PageKicker>
        <div className="contact-grid">
          <Reveal className="contact-copy">
            <h1 className="section-heading">Let’s start with <span>hello.</span></h1>
            <p>Have a question about learning support or teaching with us? Leave a note and we’ll be glad to hear from you.</p>
            <div className="contact-location"><span aria-hidden="true">⌖</span><div><strong>Bhubaneswar, Odisha</strong><small>Our initial service area</small></div></div>
          </Reveal>
          <EnquiryForm
            formId="contact"
            fields={fields}
            buttonLabel="Send your message"
            buttonClass="button-orange"
            privacy="Enquiry delivery is not connected yet. Your message will not be sent or stored."
          />
        </div>
        <div className="contact-guidance">
          <div className="contact-guidance-heading">
            <span className="story-label">HERE’S HOW TO GET STARTED</span>
            <h2>Choose the conversation you need.</h2>
          </div>
          <div className="contact-topic-grid">
            <article className="contact-topic animated-card"><span>01 / LEARNING SUPPORT</span><h3>Looking for a tutor?</h3><p>Share the student’s level, subjects, location and preferred teaching mode.</p><Link to="/find-tutor">Find a tutor <span aria-hidden="true">→</span></Link></article>
            <article className="contact-topic animated-card"><span>02 / TEACHING</span><h3>Interested in teaching?</h3><p>Tell us about your subjects, experience and the schedule you’re seeking.</p><Link to="/become-tutor">Teach with us <span aria-hidden="true">→</span></Link></article>
            <article className="contact-topic animated-card"><span>03 / OTHER QUESTIONS</span><h3>Something else on your mind?</h3><p>Use the contact form and let us know what information would be helpful.</p><a href="#contact-form">Write a message <span aria-hidden="true">→</span></a></article>
          </div>
          <p className="contact-process-note">The forms on this site are previews only; messages are not delivered or saved until a secure enquiry service is configured.</p>
        </div>
        <div className="contact-bottom"><span>FIRST BENCH <i>•</i> BHUBANESWAR, INDIA</span><a href="#top">Back to top ↑</a></div>
      </div>
    </section>
  );
}
