
import { useEffect, useRef, useState } from 'react';
import './About.css';
import vanessaPhoto from '../assets/vanessa.jpg';

const About = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className={`about-section ${isVisible ? 'about-visible' : ''}`}
      id="about"
      ref={sectionRef}
    >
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
            I am a frontend developer with an interest in business analysis
            and software design. I enjoy working on digital solutions that
            address real needs and make everyday tasks easier.
          </p>

          <p>
            I approach projects by understanding the problem first,
            identifying user and business requirements, and considering
            how those needs can be translated into practical software
            solutions.
          </p>

          <p>
            I enjoy combining problem-solving with creativity, whether
            that means designing intuitive interfaces, organising
            requirements or shaping ideas into functional applications.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
