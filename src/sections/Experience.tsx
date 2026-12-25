
import './Experience.css';


const Experience = () => (
  <section className="experience-section" id="experience">
    <div className="section-heading">
      <p className="section-eyebrow">PROFESSIONAL EXPERIENCE</p>
      <h2>Work <span>Experience.</span></h2>
    </div>

    <div className="experience-content">
      <div className="experience-marker"></div>

      <div className="experience-details">
        <p className="experience-period">01 AUGUST – PRESENT</p>

        <h3>Software Developer</h3>

        <p className="experience-company">
          Edbook Media · Work Integrated Learning (WIL)
        </p>

        <ul className="experience-responsibilities">
          <li>
            Develop and maintain responsive user interfaces for web applications.
          </li>
          <li>
            Analyse business requirements and translate them into functional
            requirements and user stories.
          </li>
          <li>
            Contribute to software design, testing and improving application
            functionality.
          </li>
        </ul>
      </div>
    </div>
  </section>
);

export default Experience;
