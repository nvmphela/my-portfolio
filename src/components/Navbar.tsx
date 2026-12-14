import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import './Navbar.css';
import { SiGithub } from 'react-icons/si';
import { FaLinkedinIn } from 'react-icons/fa';
import { Mail } from 'lucide-react';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <a href="#home" className="navbar-brand" onClick={closeMenu}>
        <span className="brand-mark">NVM.</span>
        <span className="brand-name">Nare Vanessa Mphela</span>
      </a>

      <nav className={`navbar-links ${menuOpen ? 'open' : ''}`}>
        <a href="#home" onClick={closeMenu}>Home</a>
        <a href="#about" onClick={closeMenu}>About</a>
        <a href="#skills" onClick={closeMenu}>Skills</a>
        <a href="#certifications" onClick={closeMenu}>Certifications</a>
        <a href="#projects" onClick={closeMenu}>Projects</a>
        <a href="#education" onClick={closeMenu}>Education</a>
        <a href="#contact" onClick={closeMenu}>Contact</a>
      </nav>

      <div className="navbar-socials">
        <a
          href="YOUR-GITHUB-URL"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
        >
          <SiGithub />
        </a>

        <a
          href="YOUR-LINKEDIN-URL"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
        >
          <FaLinkedinIn />
        </a>

        <a
          href="https://mail.google.com/mail/?view=cm&fs=1&to=nvmphela1@gmail.com"
          target="_blank"
          rel="noreferrer"
          aria-label="Email"
        >
          <Mail />
        </a>
      </div>

      <button
        className="navbar-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X size={23} /> : <Menu size={23} />}
      </button>
    </header>
  );
};

export default Navbar;