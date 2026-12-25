import { ArrowUpRight, Mail} from 'lucide-react';
import './Contacts.css';
import { FaLinkedinIn, FaGithub } from 'react-icons/fa';

const Contact = () => (
  <section className="contact-section" id="contact">
    <div className="contact-content">
      <p className="section-eyebrow">LET'S CONNECT</p>

      <h2>
        Have a project in
        <span> mind?</span>
      </h2>

      <p className="contact-description">
        Open to opportunities and collaborations in software development.
      </p>

      <a
        href="https://mail.google.com/mail/?view=cm&fs=1&to=nvmphela1@gmail.com"
        target="_blank"
        rel="noreferrer"
        className="contact-email"
      >
        <Mail size={18} />
        Get in touch
        <ArrowUpRight size={17} />
      </a>

      <div className="contact-socials">
        <a
          href="https://www.linkedin.com/in/vanessa-mphela-3a8b87379/"
          target="_blank"
          rel="noreferrer"
        >
          <FaLinkedinIn />
          <span>LinkedIn</span>
        </a>

        <a
          href="https://github.com/nvmphela"
          target="_blank"
          rel="noreferrer"
        >
          <FaGithub />
          <span>GitHub</span>
        </a>
      </div>
    </div>
  </section>
);

export default Contact;