import { useRef } from 'react';
import { Link } from 'react-router-dom';
import PageKicker from '../components/PageKicker.jsx';
import Reveal from '../components/Reveal.jsx';

export default function Home() {
  const pathsRef = useRef(null);

  function scrollPaths(direction) {
    const rail = pathsRef.current;
    if (rail) {
      const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
      rail.scrollBy({ left: direction * rail.clientWidth * 0.78, behavior });
    }
  }

  return (
    <>
      <section className="hero section-shell">
        <Reveal className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> For curious minds & kind teachers</p>
          <h1>Learning is better when it feels like <span>yours.</span></h1>
          <p className="hero-intro">
            Find support that meets you where you are—or bring your own spark for teaching.
            First Bench is a place for students, families and tutors to take a thoughtful next step.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/find-tutor">Find support <span aria-hidden="true">→</span></Link>
            <Link className="button button-text" to="/become-tutor">I’m a tutor <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="hero-proof">
            <span className="hero-proof-mark" aria-hidden="true">✦</span>
            <p><strong>Made for learners and the people who teach them.</strong><br />At home, online, and one question at a time.</p>
          </div>
        </Reveal>

        <Reveal className="hero-visual">
          <span className="hero-orbit hero-orbit-one" aria-hidden="true" />
          <span className="hero-orbit hero-orbit-two" aria-hidden="true" />
          <figure className="hero-photo hero-photo-main">
            <img src="/images/tutor-student-01.jpg" alt="A tutor guiding learners through a book together" fetchPriority="high" />
            <figcaption>Curiosity looks good on you.</figcaption>
          </figure>
          <figure className="hero-photo hero-photo-small">
            <img src="/images/tutor-student-03.jpg" alt="A student sharing an answer with classmates" />
          </figure>
          <div className="hero-sticker hero-sticker-top"><span>✳</span> ASK. TRY. GROW.</div>
          <div className="hero-sticker hero-sticker-bottom"><strong>aha!</strong><span>Every big idea<br />starts somewhere.</span></div>
          <span className="hero-doodle" aria-hidden="true">↗</span>
        </Reveal>
        <a className="scroll-cue" href="#learning-paths"><span /> Scroll to find your path</a>
      </section>

      <section className="path-picker-section" id="learning-paths" aria-labelledby="path-picker-title">
        <div className="section-shell">
          <div className="path-picker-heading">
            <div>
              <PageKicker number="01">Pick your first move</PageKicker>
              <h2 className="section-heading" id="path-picker-title">One bench. <span>Every kind of learner.</span></h2>
            </div>
            <div className="path-picker-tools">
              <span className="path-swipe-hint">Swipe or scroll to explore <span aria-hidden="true">↔</span></span>
              <div className="path-rail-controls">
                <button type="button" aria-label="Scroll learning paths backward" onClick={() => scrollPaths(-1)}>←</button>
                <button type="button" aria-label="Scroll learning paths forward" onClick={() => scrollPaths(1)}>→</button>
              </div>
            </div>
          </div>
          <div className="path-rail" id="path-rail" ref={pathsRef} tabIndex={0} role="region" aria-label="Explore learning paths">
            <Link className="path-card path-card-student" to="/find-tutor">
              <span className="path-card-top"><span>01 / STUDENTS & FAMILIES</span><span className="path-card-icon" aria-hidden="true">✦</span></span>
              <h3>Looking for a little learning backup?</h3>
              <p>Tell us what’s tricky, what’s clicking and what kind of support might help.</p>
              <span className="path-card-cta">Find your starting point <span aria-hidden="true">↗</span></span>
            </Link>
            <Link className="path-card path-card-tutor" to="/become-tutor">
              <span className="path-card-top"><span>02 / TUTORS & EDUCATORS</span><span className="path-card-icon" aria-hidden="true">✳</span></span>
              <h3>Ready to make a difference?</h3>
              <p>Share what you teach, how you work and the learners you love to help.</p>
              <span className="path-card-cta">Bring your teaching spark <span aria-hidden="true">↗</span></span>
            </Link>
            <Link className="path-card path-card-programs" to="/programs">
              <span className="path-card-top"><span>03 / THE NEXT BIG AHA</span><span className="path-card-icon" aria-hidden="true">◎</span></span>
              <h3>Not sure what you need yet?</h3>
              <p>Explore some ways learners can build understanding, confidence and routine.</p>
              <span className="path-card-cta">Explore learning paths <span aria-hidden="true">↗</span></span>
            </Link>
            <Link className="path-card path-card-billing" to="/billing">
              <span className="path-card-top"><span>04 / FOR INDEPENDENT TUTORS</span><span className="path-card-icon" aria-hidden="true">↗</span></span>
              <h3>Keep class totals clear.</h3>
              <p>Prepare a printable summary of completed teaching sessions.</p>
              <span className="path-card-cta">Open the class calculator <span aria-hidden="true">↗</span></span>
            </Link>
          </div>
          <div className="rail-progress" aria-hidden="true"><span /></div>
        </div>
      </section>

      <section className="section-shell intro-section home-intro">
        <PageKicker number="02">A little about us</PageKicker>
        <div className="intro-grid">
          <Reveal as="h2" className="section-heading">Good learning starts with <span>the right connection.</span></Reveal>
          <Reveal className="intro-copy">
            <p>
              First Bench brings students, parents and independent educators closer together.
              We believe great teaching is personal—and every learner deserves support that meets them where they are.
            </p>
            <Link className="inline-link" to="/about">Get to know our approach <span aria-hidden="true">→</span></Link>
          </Reveal>
        </div>
        <div className="home-links">
          <Link to="/services"><span>01</span><strong>Explore our services</strong><span aria-hidden="true">↗</span></Link>
          <Link to="/programs"><span>02</span><strong>See learning programs</strong><span aria-hidden="true">↗</span></Link>
          <Link to="/billing"><span>03</span><strong>Prepare a fee statement</strong><span aria-hidden="true">↗</span></Link>
        </div>
      </section>

      <section className="home-feature-section">
        <div className="section-shell home-feature-grid">
          <Reveal className="home-photo-frame">
            <img src="/images/tutor-student-01.jpg" alt="A teacher and young learners reading and working through a book together" loading="lazy" />
            <span className="photo-caption"><strong>Learning, together</strong><small>Patient guidance. Room to ask.</small></span>
          </Reveal>
          <Reveal className="home-feature-copy">
            <PageKicker number="03">Learning is personal</PageKicker>
            <h2 className="section-heading">A little support can make <span>a big difference.</span></h2>
            <p>Some learners need time to revisit the basics. Others are ready for a challenge, a steadier routine or someone who can make a tricky topic click. Good support starts by understanding which one matters today.</p>
            <div className="feature-points">
              <article><span>01</span><div><h3>Start with the learner</h3><p>Share what feels easy, what feels difficult and what progress would look like.</p></div></article>
              <article><span>02</span><div><h3>Choose a comfortable setup</h3><p>Explore in-person or online tuition and the subjects that matter to your family.</p></div></article>
              <article><span>03</span><div><h3>Build a steady rhythm</h3><p>Regular practice and clear communication can help learning feel more manageable.</p></div></article>
            </div>
            <Link className="inline-link" to="/find-tutor">Tell us what you’re looking for <span aria-hidden="true">→</span></Link>
          </Reveal>
        </div>
      </section>

      <section className="home-outcomes-section section-shell">
        <div className="outcomes-heading">
          <Reveal>
            <PageKicker number="04">More than a lesson</PageKicker>
            <h2 className="section-heading">Learning that leaves room <span>to grow.</span></h2>
          </Reveal>
          <Reveal className="section-aside">Progress can begin with a question, a new way to practise or the confidence to try again. Every learner’s path is their own.</Reveal>
        </div>
        <div className="outcomes-grid">
          <Reveal as="article" className="outcome-card animated-card">
            <span className="outcome-icon" aria-hidden="true">✳</span><span className="outcome-index">01 / UNDERSTANDING</span>
            <h3>Make space for questions</h3><p>Build a supportive learning environment where concepts can be revisited and questions are welcome.</p>
          </Reveal>
          <Reveal as="article" className="outcome-card animated-card">
            <span className="outcome-icon" aria-hidden="true">↗</span><span className="outcome-index">02 / CONFIDENCE</span>
            <h3>Notice the next step</h3><p>Break a bigger learning goal into manageable steps that feel clear and achievable.</p>
          </Reveal>
          <Reveal as="article" className="outcome-card animated-card">
            <span className="outcome-icon" aria-hidden="true">◎</span><span className="outcome-index">03 / CONSISTENCY</span>
            <h3>Keep a helpful rhythm</h3><p>Make room for regular practice and a learning routine that works with everyday life.</p>
          </Reveal>
        </div>
      </section>

      <section className="home-success-section">
        <div className="section-shell success-grid">
          <Reveal className="success-copy">
            <PageKicker number="05">Progress looks different for everyone</PageKicker>
            <h2 className="section-heading">The best milestones are <span>personal.</span></h2>
            <p>It might be explaining a solution in your own words, feeling ready to ask for help, or sharing work you’re proud of. First Bench is built around thoughtful support—not one-size-fits-all promises.</p>
            <Link className="inline-link" to="/programs">Explore learning support <span aria-hidden="true">→</span></Link>
          </Reveal>
          <Reveal className="success-photo-frame">
            <img src="/images/tutor-student-03.jpg" alt="A smiling student standing confidently in a classroom" loading="lazy" />
            <span className="success-photo-note">One question at a time.<br /><strong>One step at a time.</strong></span>
          </Reveal>
        </div>
      </section>

      <section className="pathways-section">
        <div className="section-shell">
          <PageKicker number="06" light>A simple first step</PageKicker>
          <div className="pathways-heading">
            <Reveal as="h2" className="section-heading">Good things begin<br />with <span>a hello.</span></Reveal>
            <Reveal className="section-aside">No complicated process. Just a little context and a conversation about what comes next.</Reveal>
          </div>
          <div className="steps-grid">
            <Reveal as="article" className="step"><span className="step-number">01</span><div className="step-content"><h3>Tell us what you need</h3><p>Share a few details about your learner or your teaching experience.</p></div></Reveal>
            <Reveal as="article" className="step"><span className="step-number">02</span><div className="step-content"><h3>We learn what matters</h3><p>Our team can follow up once enquiry delivery is connected and details are approved.</p></div></Reveal>
            <Reveal as="article" className="step"><span className="step-number">03</span><div className="step-content"><h3>Explore your next step</h3><p>Find out whether the learning support or teaching opportunity is a good fit.</p></div></Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
