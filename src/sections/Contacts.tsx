import { ArrowUpRight, Mail} from 'lucide-react';
import './Contacts.css';

const Contact = () => (
  <section className="contact-section" id="contact">
    <div className="contact-content">
      <p className="section-eyebrow">LET'S CONNECT</p>

      <h2>
        Have a project in
        <span> mind?</span>
      </h2>

      <p className="contact-description">
        I'm open to opportunities, collaborations and conversations
        about frontend development, systems analysis and software design.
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
        <a href="https://www.linkedin.com/in/vanessa-mphela-3a8b87379/" target="_blank" rel="noreferrer">
            in <span>LinkedIn</span>
        </a>

        <a href="https://github.com/nvmphela" target="_blank" rel="noreferrer">
            GH <span>GitHub</span>
        </a>
      </div>
    </div>
  </section>
);

export default Contact;