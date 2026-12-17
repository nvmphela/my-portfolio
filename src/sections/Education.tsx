
import katlehongLogo from '../assets/katlehong-logo.jpg';
import tutLogo from '../assets/tut-logo.jpg';
import './Education.css';

const Education = () => (
  <section className="education-section" id="education">
    <div className="section-heading">
      <p className="section-eyebrow">ACADEMIC BACKGROUND</p>
      <h2>My <span>Education.</span></h2>
    </div>

    <div className="education-grid">

      <article className="education-card">
        <div className="education-logo">
          <img src={tutLogo} alt="Tshwane University of Technology logo" />
        </div>

        <div className="education-details">
          <p className="education-period">2022 – PRESENT</p>
          <h3>Diploma in Computer Science</h3>
          <p className="education-institution">
            Tshwane University of Technology
          </p>
          <p className="education-description">
            Expected completion: February 2027.
          </p>
        </div>
      </article>
      
      <article className="education-card">
        <div className="education-logo">
          <img src={katlehongLogo} alt="Katlehong Secondary School logo" />
        </div>

        <div className="education-details">
          <p className="education-period">NATIONAL QUALIFICATION</p>
          <h3>National Senior Certificate</h3>
          <p className="education-institution">
            Katlehong Secondary School
          </p>
        </div>
      </article>
    </div>
  </section>
);

export default Education;
