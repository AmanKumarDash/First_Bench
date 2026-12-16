import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';

const links = [
  ['/about', 'About'],
  ['/services', 'Services'],
  ['/programs', 'Programs'],
  ['/find-tutor', 'Find a tutor'],
  ['/become-tutor', 'Teach with us'],
  ['/billing', 'Billing'],
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const linkClass = ({ isActive }) => (isActive ? 'is-active' : undefined);

  return (
    <header className="site-header" id="top">
      <Link className="brand" to="/" aria-label="First Bench home">
        <img src="/first-bench-logo.png" alt="" />
        <span className="brand-wordmark">
          <strong>First <span>Bench</span></strong>
          <small>Learn today. Lead tomorrow.</small>
        </span>
      </Link>
      <button
        className="menu-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="primary-nav"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
        <span className="sr-only">Toggle navigation</span>
      </button>
      <nav className={`primary-nav${menuOpen ? ' is-open' : ''}`} id="primary-nav" aria-label="Main navigation">
        {links.map(([to, label]) => (
          <NavLink className={linkClass} key={to} to={to} onClick={() => setMenuOpen(false)}>{label}</NavLink>
        ))}
        <NavLink className={({ isActive }) => `nav-contact${isActive ? ' is-active' : ''}`} to="/contact" onClick={() => setMenuOpen(false)}>
          Contact <span aria-hidden="true">↗</span>
        </NavLink>
      </nav>
    </header>
  );
}
