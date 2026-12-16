import { Link } from 'react-router-dom';

const links = [
  ['/about', 'About'],
  ['/services', 'Services'],
  ['/programs', 'Programs'],
  ['/find-tutor', 'Find a tutor'],
  ['/become-tutor', 'Teach with us'],
  ['/billing', 'Billing'],
  ['/contact', 'Contact'],
];

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="section-shell footer-inner">
        <Link className="footer-brand" to="/" aria-label="First Bench home">
          <img src="/first-bench-logo.png" alt="First Bench" />
        </Link>
        <p>Learn today. Lead tomorrow.<br /><span>Thoughtful learning starts here.</span></p>
        <nav className="footer-links" aria-label="Footer navigation">
          {links.map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}
        </nav>
        <div className="footer-legal">
          <span>© {new Date().getFullYear()} First Bench</span>
          <span>Content and contact details subject to client approval.</span>
        </div>
      </div>
    </footer>
  );
}
