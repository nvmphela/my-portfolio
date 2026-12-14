
import './About.css';
import vanessaPhoto from '../assets/vanessa.jpg';

const About = () => (
  <section className="about-section" id="about">
    <div className="section-heading">
      <p className="section-eyebrow">GET TO KNOW ME</p>
      <h2>About <span>Me.</span></h2>
    </div>

    <div className="about-content">
      <div className="about-image-wrapper">
        <div className="about-image-frame">
          <img src={vanessaPhoto} alt="Nare Vanessa Mphela" />
        </div>
      </div>

      <div className="about-text">
        <h3>
          Bridging thoughtful design with
          <span> practical software solutions.</span>
        </h3>

        <p>
          I am a frontend developer and systems analyst focused on creating
          user-centred digital experiences, understanding complex requirements
          and designing practical software solutions.
        </p>

        <p>
          My work involves understanding problems, analysing requirements
          and translating them into structured, user-focused digital
          solutions. I enjoy creating interfaces that are clear,
          accessible and practical to use.
        </p>

        <p>
          Through my projects, I continue to develop my ability to
          understand user needs, design software solutions and build
          meaningful digital experiences.
        </p>
      </div>
    </div>
  </section>
);

export default About;
