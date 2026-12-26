
import eversteadDesktop from '../assets/everstead-dt.png';
import eversteadPhone from '../assets/everstead-phn.jpeg';
import tshwaneDesktop from '../assets/tshwane-dt.png';
import tshwanePhone from '../assets/tshwane-phn.jpeg';
import salonDesktop from '../assets/salon-dt.png';
import salonPhone from '../assets/salon-phn.jpeg';

import './Projects.css';

const Projects = () => (
  <section className="projects-section" id="projects">
    <div className="section-heading">
      <p className="section-eyebrow">SELECTED WORK</p>
      <h2>Featured <span>Projects.</span></h2>
    </div>

    <div className="projects-grid">
      {/* Everstead */}
      <article className="project-card">
        <div className="project-visual">
          <img
            src={eversteadDesktop}
            alt="Everstead desktop application"
            className="project-desktop"
          />
          <img
            src={eversteadPhone}
            alt="Everstead mobile application"
            className="project-phone"
          />
        </div>

        <div className="project-info">
          <p className="project-number">01 / PERSONAL PROJECT</p>
          <h3>Everstead</h3>

          <p className="project-description">
            A retirement income and expense tracking application designed
            to help people understand their spending patterns and plan
            around their actual monthly expenses.
          </p>

          <div className="project-role">
            <h4>My Role</h4>
            <p>
              Sole Developer — responsible for requirements analysis,
              system design, database integration, frontend development
              and deployment.
            </p>
          </div>

          <div className="project-technologies">
            <span>Next.js</span>
            <span>React.js</span>
            <span>TypeScript</span>
            <span>Supabase</span>
          </div>

          <div className="project-links">
            <a href="https://everstead-blue.vercel.app/" target="_blank" rel="noreferrer" className="project-primary-link">
              Live Project ↗
            </a>
            <a href="/documents/Everstead-System-Analysis-and-Software-Design.pdf" target="_blank" rel="noreferrer" className="project-secondary-link">
              Analysis & Design ↗
            </a>
            <a href="https://github.com/nvmphela/Everstead" target="_blank" rel="noreferrer" className="project-secondary-link">
              GitHub ↗
            </a>
          </div>
        </div>
      </article>

      {/* Tshwane Heritage */}
      <article className="project-card">
        <div className="project-visual">
          <img
            src={tshwaneDesktop}
            alt="Tshwane Heritage desktop application"
            className="project-desktop"
          />
          <img
            src={tshwanePhone}
            alt="Tshwane Heritage mobile application"
            className="project-phone"
          />
        </div>

        <div className="project-info">
          <p className="project-number">02 / GROUP PROJECT</p>
          <h3>Tshwane Heritage AI Lens</h3>

          <p className="project-description">
            A digital heritage platform designed to make Tshwane's
            historical sites, attractions and cultural information
            easier to discover and explore.
          </p>

          <div className="project-role">
            <h4>My Role</h4>
            <p>
              Frontend Developer & Business Analyst — contributed to
              interface development, requirements analysis and
              translating project requirements into user-focused
              functionality.
            </p>
          </div>

          <div className="project-technologies">
            <span>Next.js</span>
            <span>React.js</span>
            <span>TypeScript</span>
            <span>Supabase</span>
          </div>

          <div className="project-links">
            <a href="https://www.heritageailens.co.za/" target="_blank" rel="noreferrer" className="project-primary-link">
              View Project ↗
            </a>
            <a href="/documents/tshwane-heritage-analysis-and-design.pdf" target="_blank" rel="noreferrer" className="project-secondary-link">
              Analysis & Design ↗
            </a>
          </div>
        </div>
      </article>

      {/* Beauty Studio */}
      <article className="project-card">
        <div className="project-visual">
          <img
            src={salonDesktop}
            alt="Beauty Studio desktop website"
            className="project-desktop"
          />
          <img
            src={salonPhone}
            alt="Beauty Studio mobile website"
            className="project-phone"
          />
        </div>

        <div className="project-info">
          <p className="project-number">03 / PERSONAL PROJECT(IN PROGRESS)</p>
          <h3>Beauty Studio</h3>

          <p className="project-description">
            A customizable salon website template designed for local township
            salons looking to move their businesses online, replacing informal
            WhatsApp-based booking and service enquiries with a more structured
            digital presence.
          </p>

          <div className="project-role">
            <h4>My Role</h4>
            <p>
              Sole Developer — responsible for concept development,
              requirements analysis, UI/UX design, frontend development
              and deployment.
            </p>
          </div>

          <div className="project-technologies">
            <span>Next.js</span>
            <span>React.js</span>
            <span>TypeScript</span>
            <span>Tailwind CSS</span>
          </div>

          <div className="project-links">
            <a
              href="https://beauty-studio-kappa.vercel.app/"
              target="_blank"
              rel="noreferrer"
              className="project-primary-link"
            >
              Live Project ↗
            </a>
            <a
              href="https://github.com/nvmphela/beauty-studio"
              target="_blank"
              rel="noreferrer"
              className="project-secondary-link"
            >
              GitHub ↗
            </a>
          </div>
        </div>
      </article>
    </div>
  </section>
);

export default Projects;
