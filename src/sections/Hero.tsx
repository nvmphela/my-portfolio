
import { ArrowDown} from 'lucide-react';
import './Hero.css';

const Hero = () => (
  <section className="hero-section" id="home">
    <div className="hero-watermark">NVM</div>

    <div className="hero-content">
      <div className="hero-status">
        <span className="status-dot"></span>
        Available for opportunities
      </div>

      <p className="hero-eyebrow">HELLO, I'M</p>

      <h1>
        Nare Vanessa
        <span>Mphela.</span>
      </h1>

      <h2>
        Frontend Developer <span>&</span> Systems Analyst
      </h2>

      <p className="hero-specialisations">
        Frontend Development <span>·</span> Systems Analysis <span>·</span> Software Design
      </p>

      <p className="hero-description">
        I build user-focused digital experiences and analyse business
        requirements to design practical software solutions.
      </p>

      <div className="hero-buttons">
        <a href="#contact" className="hero-primary-btn">
          Contact 
        </a>

        <a
          href="/documents/Resume.pdf"
          className="hero-secondary-btn"
          target="_blank"
          rel="noreferrer"
        >
          Resume
        </a>
      </div>

      <a href="#about" className="hero-scroll">
        <ArrowDown size={15} />
        Scroll to explore
      </a>
    </div>

    <div className="hero-side-label">PORTFOLIO · 2026</div>
  </section>
);

export default Hero;
