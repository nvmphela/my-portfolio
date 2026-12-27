
import './Certifications.css';

const certifications = [
  {
    title: 'Build a Free Website with WordPress',
    provider: 'Coursera',
    year: '2025',
    link: 'https://coursera.org/verify/NBKKZY2EE0NU',
    linkLabel: 'View Certificate',
  },
  {
    title: 'Advanced Software Design',
    provider: 'HardCoded',
    year: '2026',
    link: 'https://hardcoded.co.za/certificates/HC-2026-000041',
    linkLabel: 'View Certificate',
  },
  {
    title: 'Excel',
    provider: 'Coursera',
    year: '2025',
    link: 'https://coursera.org/verify/KUCHLYKYDBBH',
    linkLabel: 'View Certificate',
  },
  {
    title: 'Full Stack Development',
    provider: 'FNB App Academy',
    year: '2025',
    link: '/documents/certifications/fnb-fullstack.pdf',
    linkLabel: 'View Certificate',
  },
  {
    title: 'Introduction to Modern AI',
    provider: 'Cisco Networking Academy',
    year: '2026',
    link: 'https://www.netacad.com/recognitions/verify/96dc12fd-183f-456e-9853-4a88ca0a5101',
    linkLabel: 'View Certificate',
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
          <div className="timeline-content">
            <div className="timeline-info">
              <p className="timeline-provider">
                {certification.provider}
              </p>

              <h3>{certification.title}</h3>

              <p className="timeline-year">
                {certification.year}
              </p>

              <a
                href={certification.link}
                target="_blank"
                rel="noopener noreferrer"
                className="timeline-link"
              >
                {certification.linkLabel} ↗
              </a>
            </div>
          </div>

          <div className="timeline-marker">
            {String(index + 1).padStart(2, '0')}
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Certifications;
