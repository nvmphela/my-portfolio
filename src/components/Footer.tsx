import './Footer.css';

const Footer = () => (
  <footer className="footer">
    <div className="footer-main">
      <a href="#home" className="footer-brand">
        NVM<span>.</span>
      </a>

      <p>
        Frontend Development · Systems Analysis · Software Design
      </p>

      <nav className="footer-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#certifications">Certifications</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </nav>
    </div>

    <div className="footer-bottom">
      <p>© {new Date().getFullYear()} Nare Vanessa Mphela. All rights reserved.</p>
      <a href="#home">Back to top ↑</a>
    </div>
  </footer>
);

export default Footer;