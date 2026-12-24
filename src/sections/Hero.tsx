
import {
  ArrowDown,
  ArrowUpRight,
  BarChart3,
  Code2,
  Download,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import './Hero.css';
import heroImage from '../assets/hero-back.jpeg';

const Hero = () => (
  <section className="hero-section" id="home">
    <div className="hero-glow hero-glow-one"></div>
    <div className="hero-glow hero-glow-two"></div>
    <div className="hero-grid"></div>
    <div className="hero-watermark">NVM</div>

    <div className="hero-content">
      <div className="hero-status reveal reveal-1">
        <span className="status-dot"></span>
        Available for opportunities
      </div>

      <p className="hero-eyebrow reveal reveal-2">HELLO, I'M</p>

      <h1 className="reveal reveal-3">
        Nare Vanessa
        <span>Mphela.</span>
      </h1>

      <h2 className="reveal reveal-4">Frontend Developer <span>&</span> Business Analyst</h2>

      <p className="hero-specialisations reveal reveal-5">
        Frontend Development <span>·</span> Business Analysis
        <span>·</span> Software Design
      </p>

      <p className="hero-description reveal reveal-6">
        I build user-focused digital experiences and analyse business
        requirements to design practical software solutions.
      </p>

      <div className="hero-buttons reveal reveal-7">
        <a href="#contact" className="hero-primary-btn">
          <Mail size={17} />
          Contact
          <ArrowUpRight size={17} />
        </a>

        <a
          href="/documents/Resume.pdf"
          className="hero-secondary-btn"
          target="_blank"
          rel="noreferrer"
        >
          <Download size={17} />
          Resume
        </a>
      </div>

      <div className="hero-highlights reveal reveal-8">
        <div className="hero-highlight">
          <Code2 />
          <span>Build Innovative<br />Solutions</span>
        </div>

        <div className="hero-highlight">
          <BarChart3 />
          <span>Analyse Business<br />Needs</span>
        </div>

        <div className="hero-highlight">
          <ShieldCheck />
          <span>Create User-Centred<br />Experiences</span>
        </div>
      </div>

      <a href="#about" className="hero-scroll reveal reveal-9">
        <span className="scroll-icon"><ArrowDown size={15} /></span>
        Scroll to explore
      </a>
    </div>

    <div className="hero-visual">
      <img
        src={heroImage}
        alt="Web development workspace illustration"
        className="hero-image"
      />
    </div>
  </section>
);

export default Hero;
