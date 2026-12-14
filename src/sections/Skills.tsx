import './Skills.css';

const skillGroups = [
  {
    title: 'Frontend Development',
    skills: [
      'React.js',
      'Next.js',
      'HTML',
      'CSS',
      'Responsive Design',
    ],
  },
  {
    title: 'Programming Languages',
    skills: [
      'Java',
      'JavaScript',
      'TypeScript',
    ],
  },
  {
    title: 'Systems Analysis & Design',
    skills: [
      'Requirements Analysis',
      'Business Analysis',
      'System Analysis',
      'Software Design',
      'UI/UX Design',
      'User Research',
    ],
  },
  {
    title: 'Tools & Technologies',
    skills: [
      'Supabase',
      'SQL',
      'GitHub',
      'Vercel',
      'Database Management',
    ],
  },
];

const Skills = () => (
  <section className="skills-section" id="skills">
    <div className="section-heading">
      <p className="section-eyebrow">WHAT I WORK WITH</p>
      <h2>Skills & <span>Expertise.</span></h2>
    </div>

    <div className="skills-grid">
      {skillGroups.map((group) => (
        <div className="skill-card" key={group.title}>
          <h3>{group.title}</h3>

          <div className="skill-list">
            {group.skills.map((skill) => (
              <span className="skill-tag" key={skill}>
                {skill}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Skills;