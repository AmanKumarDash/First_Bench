import { Link } from 'react-router-dom';
import PageKicker from '../components/PageKicker.jsx';
import Reveal from '../components/Reveal.jsx';

const services = [
  {
    number: '01',
    symbol: '↗',
    label: 'FOR STUDENTS & FAMILIES',
    title: 'Home tuition, made personal.',
    description: 'Tell us what your learner needs. We’ll help you explore one-to-one tuition options that fit your goals and preferred learning setup.',
    image: '/images/tutor-student-01.jpg',
    imageAlt: 'A teacher helping young learners read together',
    to: '/find-tutor',
    action: 'Share what you’re looking for',
    primary: true,
  },
  {
    number: '02',
    symbol: '✳',
    label: 'FOR EDUCATORS',
    title: 'Teaching opportunities with purpose.',
    description: 'Bring your subject knowledge and care for learners. Tell us about your experience and the opportunities you’re seeking.',
    image: '/images/learning-together.jpg',
    imageAlt: 'Educators collaborating around a table',
    to: '/become-tutor',
    action: 'Introduce yourself',
  },
  {
    number: '03',
    symbol: '◎',
    label: 'SIMPLE ADMIN, LESS FUSS',
    title: 'Teaching fee statements.',
    description: 'Prepare a clear, printable summary of completed classes using the simple billing calculator. No account or saved history needed.',
    image: '/images/tutor-student-04.jpg',
    imageAlt: 'A student taking notes during an online lesson',
    to: '/billing',
    action: 'Try the billing tool',
  },
];

export default function Services() {
  return (
    <section className="services-section">
      <div className="section-shell services-page">
        <PageKicker number="02">What we do</PageKicker>
        <div className="section-title-row">
          <Reveal as="h1" className="section-heading">Support that makes<br /><span>room to grow.</span></Reveal>
          <Reveal className="section-aside">A human approach to learning support, designed around the people in the classroom.</Reveal>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <Reveal as="article" className={`service-card animated-card${service.primary ? ' service-primary' : ''}`} key={service.number}>
              <img className="service-image" src={service.image} alt={service.imageAlt} loading="lazy" />
              <span className="service-symbol" aria-hidden="true">{service.symbol}</span>
              <span className="service-number">{service.number}</span>
              <p className="card-label">{service.label}</p>
              <h2>{service.title}</h2>
              <p>{service.description}</p>
              <Link className="card-link" to={service.to}>{service.action} <span aria-hidden="true">→</span></Link>
            </Reveal>
          ))}
        </div>
        <div className="service-guidance">
          <div><span className="story-label">CHOOSING A STARTING POINT</span><h2>Begin with what would help most right now.</h2></div>
          <p>Think about the subjects or skills you want to focus on, the learner’s current goals, preferred location or online setup, and the times that may work. A little context makes the first conversation more useful.</p>
        </div>
        <p className="content-note">Service availability and final offerings are subject to confirmation by First Bench.</p>
      </div>
    </section>
  );
}
