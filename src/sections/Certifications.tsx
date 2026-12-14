
import courseraWordPress from '../assets/coursera-wordpress.png';
import courseraExcel from '../assets/coursera-excel.png';
import fnbFullstack from '../assets/fnb-fullstack.png';
import ciscoModernAI from '../assets/cisco-modern-ai.png';
import './Certifications.css';

const certifications = [
  {
    title: 'Build a Free Website with WordPress',
    provider: 'Coursera',
    image: courseraWordPress,
    pdf: '/documents/certifications/coursera-wordpress.pdf',
  },
  {
    title: 'Excel',
    provider: 'Coursera',
    image: courseraExcel,
    pdf: '/documents/certifications/coursera-excel.pdf',
  },
  {
    title: 'Full Stack Development',
    provider: 'FNB App Academy',
    image: fnbFullstack,
    pdf: '/documents/certifications/fnb-fullstack.pdf',
  },
  {
    title: 'Introduction to Modern AI',
    provider: 'Cisco Networking Academy',
    image: ciscoModernAI,
    pdf: '/documents/certifications/cisco-modern-ai.pdf',
  },
];

const Certifications = () => (
  <section className="certifications-section" id="certifications">
    <div className="section-heading">
      <p className="section-eyebrow">CONTINUOUS LEARNING</p>
      <h2>Certifications & <span>Courses.</span></h2>
    </div>

    <div className="certifications-grid">
      {certifications.map((certification) => (
        <article className="certification-card" key={certification.title}>
          <a
            href={certification.pdf}
            target="_blank"
            rel="noreferrer"
            className="certification-image-link"
            aria-label={`View ${certification.title} certificate`}
          >
            <img src={certification.image} alt={`${certification.title} certificate`} />
          </a>

          <div className="certification-info">
            <p className="certification-provider">{certification.provider}</p>
            <h3>{certification.title}</h3>
            <a
              href={certification.pdf}
              target="_blank"
              rel="noreferrer"
              className="certification-link"
            >
              View Certificate ↗
            </a>
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default Certifications;
