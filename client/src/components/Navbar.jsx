import { useState } from "react";
import { NavLink } from "react-router-dom";
import "../styles/navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <NavLink to="/" className="brand" onClick={closeMenu}>
          <span className="brand__badge">J</span>
          <span>
            <strong>JogaApp Technologies</strong>
            <small>Pvt. Ltd.</small>
          </span>
        </NavLink>

        <nav className="nav-links">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/services">Services</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/training">Training</NavLink>
          <NavLink to="/career">Career</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>

        <div className="navbar__actions">
          <NavLink to="/contact" className="btn btn--primary navbar__cta">
            Contact Our Team
          </NavLink>

          <button
            type="button"
            className={`mobile-toggle ${menuOpen ? "mobile-toggle--open" : ""}`}
            aria-label="Toggle mobile menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <div className={`mobile-menu ${menuOpen ? "mobile-menu--open" : ""}`}>
        <div className="container mobile-menu__inner">
          <NavLink to="/" onClick={closeMenu}>Home</NavLink>
          <NavLink to="/services" onClick={closeMenu}>Services</NavLink>
          <NavLink to="/about" onClick={closeMenu}>About</NavLink>
          <NavLink to="/training" onClick={closeMenu}>Training</NavLink>
          <NavLink to="/career" onClick={closeMenu}>Career</NavLink>
          <NavLink to="/contact" onClick={closeMenu}>Contact</NavLink>
          <NavLink to="/contact" className="btn btn--primary mobile-menu__cta" onClick={closeMenu}>
            Contact Our Team
          </NavLink>
        </div>
      </div>
    </header>
  );
}
