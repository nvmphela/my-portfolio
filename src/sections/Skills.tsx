
import {
  SiReact,
  SiNextdotjs,
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTypescript,
  SiSupabase,
  SiGit,
  SiGithub,
  SiVercel,
  SiMysql,
} from 'react-icons/si';

import {
  Coffee,
  Database,
  Palette,
  Search,
  FileSearch,
  Workflow,
  LayoutDashboard,
} from 'lucide-react';

import './Skills.css';

const skillGroups = [
  {
    title: 'Frontend Development',
    skills: [
      { name: 'React.js', icon: SiReact },
      { name: 'Next.js', icon: SiNextdotjs },
      { name: 'HTML', icon: SiHtml5 },
      { name: 'CSS', icon: SiCss, },
    ],
  },
  {
    title: 'Programming Languages',
    skills: [
      { name: 'Java', icon: Coffee },
      { name: 'JavaScript', icon: SiJavascript },
      { name: 'TypeScript', icon: SiTypescript },
    ],
  },
  {
    title: 'Systems Analysis & Design',
    skills: [
      { name: 'Requirements Analysis', icon: FileSearch },
      { name: 'Business Analysis', icon: Search },
      { name: 'System Analysis', icon: Workflow },
      { name: 'Software Design', icon: LayoutDashboard },
      { name: 'UI/UX Design', icon: Palette },
    ],
  },
  {
    title: 'Tools & Technologies',
    skills: [
      { name: 'Supabase', icon: SiSupabase },
      { name: 'SQL', icon: SiMysql },
      { name: 'Git', icon: SiGit },
      { name: 'GitHub', icon: SiGithub },
      { name: 'Vercel', icon: SiVercel },
      { name: 'Database Management', icon: Database },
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
            {group.skills.map((skill) => {
              const Icon = skill.icon;

              return (
                <div className="skill-item" key={skill.name}>
                  <Icon className="skill-icon" />
                  <span>{skill.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Skills;
