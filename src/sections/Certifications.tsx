
import courseraWordPress from '../assets/coursera-wordpress.png';
import courseraExcel from '../assets/coursera-excel.png';
import fnbFullstack from '../assets/fnb-fullstack.png';
import ciscoModernAI from '../assets/cisco-modern-ai.png';
import './Certifications.css';

const certifications = [
  {
    title: 'Build a Free Website with WordPress',
    provider: 'Coursera',
    year: '2025',
    image: courseraWordPress,
    pdf: '/documents/certifications/coursera-wordpress.pdf',
  },
  {
    title: 'Excel',
    provider: 'Coursera',
    year: '2025',
    image: courseraExcel,
    pdf: '/documents/certifications/coursera-excel.pdf',
  },
  {
    title: 'Full Stack Development',
    provider: 'FNB App Academy',
    year: '2025',
    image: fnbFullstack,
    pdf: '/documents/certifications/fnb-fullstack.pdf',
  },
  {
    title: 'Introduction to Modern AI',
    provider: 'Cisco Networking Academy',
    year: '2026',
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

    <div className="certification-timeline">
      <div className="timeline-line"></div>

      {certifications.map((certification, index) => (
        <div
          className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
          key={certification.title}
        >
          <a
            href={certification.pdf}
            target="_blank"
            rel="noreferrer"
            className="timeline-content"
            aria-label={`View ${certification.title} certificate`}
          >
            <div className="timeline-info">
              <p className="timeline-provider">
                {certification.provider}
              </p>

              <h3>{certification.title}</h3>

              <p className="timeline-year">
                {certification.year}
              </p>
            </div>

            <div className="timeline-preview">
              <img
                src={certification.image}
                alt={`${certification.title} certificate preview`}
              />
            </div>
          </a>

          <div className="timeline-marker">
            {String(index + 1).padStart(2, '0')}
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Certifications;
