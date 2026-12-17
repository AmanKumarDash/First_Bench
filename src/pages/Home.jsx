import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import AudienceSwitcher from '../components/AudienceSwitcher.jsx';
import PageKicker from '../components/PageKicker.jsx';
import Reveal from '../components/Reveal.jsx';
import { learningTracks, trackCategories } from '../data/learningTracks.js';
import useInfiniteScroll from '../hooks/useInfiniteScroll.js';

export default function Home() {
  const pathsRef = useRef(null);
  const homeTrackRailRef = useRef(null);
  const [activeTrackCategory, setActiveTrackCategory] = useState(trackCategories[0]);
  const visibleTracks = activeTrackCategory === trackCategories[0]
    ? learningTracks
    : learningTracks.filter((track) => track.category === activeTrackCategory);
  const autoScrollTracks = visibleTracks.length >= 3;

  useInfiniteScroll(pathsRef);
  useInfiniteScroll(homeTrackRailRef, { enabled: autoScrollTracks, cycleKey: activeTrackCategory });

  function scrollPaths(direction) {
    const rail = pathsRef.current;
    if (rail) {
      const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
      rail.scrollBy({ left: direction * rail.clientWidth * 0.78, behavior });
    }
  }

  function scrollHomeTracks(direction) {
    const rail = homeTrackRailRef.current;
    if (!rail) return;
    const firstCard = rail.querySelector('.track-card');
    const gap = Number.parseFloat(window.getComputedStyle(rail).columnGap) || 16;
    const cardWidth = firstCard ? firstCard.getBoundingClientRect().width : rail.clientWidth * 0.8;
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    rail.scrollBy({ left: direction * (cardWidth + gap), behavior });
  }

  function selectTrackCategory(category) {
    setActiveTrackCategory(category);
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    homeTrackRailRef.current?.scrollTo({ left: 0, behavior });
  }

  return (
    <>
      <section className="hero section-shell">
        <Reveal className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> Students, families & tutors</p>
          <h1>Find learning support that fits <span>your goals.</span></h1>
          <p className="hero-intro">
            Explore tutoring ideas, share the subjects and setup you have in mind, or introduce yourself as an educator.
            First Bench is building a learner-first community in Bhubaneswar.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/find-tutor">Find learning support <span aria-hidden="true">→</span></Link>
            <Link className="button button-text" to="/become-tutor">Teach with us <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="hero-proof">
            <span className="hero-proof-mark" aria-hidden="true">✦</span>
            <p><strong>One bench for learners and educators.</strong><br />School support, exam prep and skills to explore.</p>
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

      <section className="home-promise-strip section-shell" aria-label="First Bench learning options">
        <article>
          <span>01</span>
          <div><h2>Start with a goal</h2><p>Share a subject, a question or a learning habit.</p></div>
        </article>
        <article>
          <span>02</span>
          <div><h2>Explore a setup</h2><p>Consider home or online learning as you plan.</p></div>
        </article>
        <article>
          <span>03</span>
          <div><h2>Find your next step</h2><p>Browse draft tracks for learners and tutors.</p></div>
        </article>
      </section>

      <section className="home-programs-section" aria-labelledby="home-programs-title">
        <div className="section-shell">
          <div className="home-programs-heading">
            <div>
              <span className="story-label">LEARNING OPTIONS AT FIRST BENCH</span>
              <h2 id="home-programs-title">A starting point for <span>every kind of goal.</span></h2>
              <p>Browse original draft tracks for school learning, exam preparation and skills or interests.</p>
            </div>
            <Link className="inline-link" to="/programs">Explore all learning tracks <span aria-hidden="true">→</span></Link>
          </div>
          <div className="track-explorer-heading home-track-heading">
            <div>
              <span className="story-label">PICK A LEARNING LANE</span>
              <h2>What would you like to work on?</h2>
            </div>
            <div className="track-controls">
              <span>{autoScrollTracks ? 'Slow scroll · hover or focus to pause' : 'Choose another category to browse'}</span>
              <button type="button" aria-label="Previous featured learning track" disabled={!autoScrollTracks} onClick={() => scrollHomeTracks(-1)}>←</button>
              <button type="button" aria-label="Next featured learning track" disabled={!autoScrollTracks} onClick={() => scrollHomeTracks(1)}>→</button>
            </div>
          </div>
          <div className="track-filters" role="group" aria-label="Filter featured learning tracks">
            {trackCategories.map((category) => (
              <button
                type="button"
                key={category}
                aria-pressed={activeTrackCategory === category}
                className={activeTrackCategory === category ? 'is-selected' : ''}
                onClick={() => selectTrackCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
          <div className="track-rail auto-scroll-rail" ref={homeTrackRailRef} tabIndex={0} role="region" aria-label="Featured First Bench learning tracks">
            <div className="auto-rail-track">
              <div className="auto-rail-group">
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
                    <ul>{track.focus.map((item) => <li key={item}>{item}</li>)}</ul>
                    <div className="track-card-fee"><span>FEE PLAN</span><strong>Confirm directly</strong></div>
                    <Link className="track-card-link" to={`/find-tutor?track=${encodeURIComponent(track.name)}`}>
                      Ask about this track <span aria-hidden="true">↗</span>
                    </Link>
                  </Reveal>
                ))}
              </div>
              {autoScrollTracks && (
                <div className="auto-rail-group" aria-hidden="true" inert>
                  {visibleTracks.map((track, index) => (
                    <article className={`track-card animated-card track-card-${index % 4}`} key={track.name}>
                      <div className="track-card-top">
                        <span>{track.label}</span>
                        <span className="track-card-star" aria-hidden="true">{index % 2 === 0 ? '✳' : '↗'}</span>
                      </div>
                      <span className="track-card-stage">{track.stage}</span>
                      <p className="track-card-category">{track.category}</p>
                      <h3>{track.name}</h3>
                      <p className="track-card-description">{track.description}</p>
                      <ul>{track.focus.map((item) => <li key={item}>{item}</li>)}</ul>
                      <div className="track-card-fee"><span>FEE PLAN</span><strong>Confirm directly</strong></div>
                      <span className="track-card-link">Ask about this track <span aria-hidden="true">↗</span></span>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
          <p className="track-disclaimer">These track names and class stages are proposed concepts, not confirmed batches or service guarantees. Availability and fees must be confirmed before lessons begin.</p>
        </div>
      </section>

      <section className="path-picker-section" id="learning-paths" aria-labelledby="path-picker-title">
        <div className="section-shell">
          <div className="path-picker-heading">
            <div>
              <PageKicker number="01">Pick your first move</PageKicker>
              <h2 className="section-heading" id="path-picker-title">One bench. <span>Every kind of learner.</span></h2>
            </div>
            <div className="path-picker-tools">
              <span className="path-swipe-hint" id="path-scroll-hint">Slow scroll · hover or focus to pause <span aria-hidden="true">↔</span></span>
              <div className="path-rail-controls">
                <button type="button" aria-label="Scroll learning paths backward" onClick={() => scrollPaths(-1)}>←</button>
                <button type="button" aria-label="Scroll learning paths forward" onClick={() => scrollPaths(1)}>→</button>
              </div>
            </div>
          </div>
          <div className="path-rail auto-scroll-rail" id="path-rail" ref={pathsRef} tabIndex={0} role="region" aria-label="Explore learning paths" aria-describedby="path-scroll-hint">
            <div className="auto-rail-track">
              {[false, true].map((isDuplicate) => (
                <div className="auto-rail-group" key={isDuplicate ? 'duplicate' : 'primary'} aria-hidden={isDuplicate || undefined} inert={isDuplicate}>
                  <Link className="path-card path-card-student" to="/find-tutor" tabIndex={isDuplicate ? -1 : undefined}>
                    <span className="path-card-top"><span>01 / STUDENTS & FAMILIES</span><span className="path-card-icon" aria-hidden="true">✦</span></span>
                    <h3>Looking for a little learning backup?</h3>
                    <p>Tell us what’s tricky, what’s clicking and what kind of support might help.</p>
                    <span className="path-card-cta">Find your starting point <span aria-hidden="true">↗</span></span>
                  </Link>
                  <Link className="path-card path-card-tutor" to="/become-tutor" tabIndex={isDuplicate ? -1 : undefined}>
                    <span className="path-card-top"><span>02 / TUTORS & EDUCATORS</span><span className="path-card-icon" aria-hidden="true">✳</span></span>
                    <h3>Ready to make a difference?</h3>
                    <p>Share what you teach, how you work and the learners you love to help.</p>
                    <span className="path-card-cta">Bring your teaching spark <span aria-hidden="true">↗</span></span>
                  </Link>
                  <Link className="path-card path-card-programs" to="/programs" tabIndex={isDuplicate ? -1 : undefined}>
                    <span className="path-card-top"><span>03 / THE NEXT BIG AHA</span><span className="path-card-icon" aria-hidden="true">◎</span></span>
                    <h3>Not sure what you need yet?</h3>
                    <p>Explore some ways learners can build understanding, confidence and routine.</p>
                    <span className="path-card-cta">Explore learning paths <span aria-hidden="true">↗</span></span>
                  </Link>
                  <Link className="path-card path-card-billing" to="/billing" tabIndex={isDuplicate ? -1 : undefined}>
                    <span className="path-card-top"><span>04 / FOR INDEPENDENT TUTORS</span><span className="path-card-icon" aria-hidden="true">↗</span></span>
                    <h3>Keep class totals clear.</h3>
                    <p>Prepare a printable summary of completed teaching sessions.</p>
                    <span className="path-card-cta">Open the class calculator <span aria-hidden="true">↗</span></span>
                  </Link>
                </div>
              ))}
            </div>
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

      <section className="home-audience-section section-shell">
        <AudienceSwitcher context="home" />
      </section>

      <section className="home-fee-section">
        <div className="section-shell home-fee-card">
          <div className="home-fee-copy">
            <span className="story-label">FEES & PLANNING</span>
            <h2>Clear details make for a better start.</h2>
            <p>First Bench hasn’t published a rate card. Discuss the subject, lesson setup, schedule and fee directly before arranging tuition.</p>
            <Link className="inline-link" to="/programs#fee-planning">See what to discuss <span aria-hidden="true">→</span></Link>
          </div>
          <div className="home-fee-steps" aria-label="Details to agree with your tutor">
            <span><b>01</b> Learning focus</span>
            <span><b>02</b> Lesson setup</span>
            <span><b>03</b> Fee and schedule</span>
          </div>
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

      <section className="home-feedback-section" aria-labelledby="home-feedback-title">
        <div className="section-shell">
          <div className="home-feedback-heading">
            <div>
              <span className="story-label">REVIEWS & COMMUNITY FEEDBACK</span>
              <h2 id="home-feedback-title">Trust should be earned, <span>not staged.</span></h2>
            </div>
            <p>First Bench does not have verified public reviews yet. We will only share real feedback with permission—not borrowed or sample testimonials.</p>
          </div>
          <div className="feedback-status-panel">
            <div className="feedback-status">
              <span aria-hidden="true">✦</span>
              <div><strong>Honest feedback comes first.</strong><p>Reviews will be added when First Bench has real learning experiences to share.</p></div>
            </div>
            <div className="feedback-prompt-grid">
              <article>
                <span>01 / STUDENTS & FAMILIES</span>
                <h3>What made support useful?</h3>
                <p>Consider learner goals, communication, schedule and whether the learning setup felt comfortable.</p>
              </article>
              <article>
                <span>02 / TUTORS & EDUCATORS</span>
                <h3>Were expectations clear?</h3>
                <p>Think about the learning brief, agreed responsibilities, communication and teaching arrangement.</p>
              </article>
            </div>
            <Link className="inline-link" to="/contact">Talk to First Bench <span aria-hidden="true">→</span></Link>
          </div>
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

      <section className="home-contact-cta">
        <div className="section-shell home-contact-inner">
          <div>
            <span className="story-label">FIRST BENCH • BHUBANESWAR, ODISHA</span>
            <h2>Have a question before you begin?</h2>
            <p>Tell us whether you’re exploring support for a learner, a teaching opportunity or one of our draft learning tracks.</p>
          </div>
          <div className="home-contact-actions">
            <Link className="button button-orange" to="/contact">Contact First Bench <span aria-hidden="true">→</span></Link>
            <Link className="button button-outline" to="/programs">Review the learning tracks <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
