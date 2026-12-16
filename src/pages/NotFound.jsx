import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="section-shell not-found">
      <p className="eyebrow"><span className="eyebrow-dot" /> Page not found</p>
      <h1 className="section-heading">Let’s get you <span>back on track.</span></h1>
      <Link className="button button-primary" to="/">Back to home <span aria-hidden="true">→</span></Link>
    </section>
  );
}
