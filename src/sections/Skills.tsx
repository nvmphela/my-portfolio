
import {
  SiReact,
  SiNextdotjs,
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTypescript,
  SiSupabase,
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

const skillOrbits = [
  {
    className: 'orbit-one',
    skills: [
      { name: 'React.js', icon: SiReact, color: '#61DAFB' },
      { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
      { name: 'HTML', icon: SiHtml5, color: '#E34F26' },
      { name: 'CSS', icon: SiCss, color: '#1572B6' },
    ],
  },
  {
    className: 'orbit-two',
    skills: [
      { name: 'Next.js', icon: SiNextdotjs, color: '#FFFFFF' },
      { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
      { name: 'Java', icon: Coffee, color: '#E76F00' },
      { name: 'Supabase', icon: SiSupabase, color: '#3ECF8E' },
      { name: 'GitHub', icon: SiGithub, color: '#FFFFFF' },
    ],
  },
  {
    className: 'orbit-three',
    skills: [
      { name: 'Vercel', icon: SiVercel, color: '#FFFFFF' },
      { name: 'SQL', icon: SiMysql, color: '#4479A1' },
      { name: 'Requirements Analysis', icon: FileSearch, color: '#DCA7C4' },
      { name: 'Business Analysis', icon: Search, color: '#DCA7C4' },
      { name: 'Process Analysis', icon: Workflow, color: '#DCA7C4' },
      { name: 'Software Design', icon: LayoutDashboard, color: '#DCA7C4' },
      { name: 'UI/UX Design', icon: Palette, color: '#DCA7C4' },
      { name: 'Database Management', icon: Database, color: '#DCA7C4' },
    ],
  },
];

const Skills = () => (
  <section className="skills-section" id="skills">
    <div className="section-heading">
      <p className="section-eyebrow">WHAT I WORK WITH</p>
      <h2>Skills & <span>Expertise.</span></h2>
    </div>

    <div className="skills-orbit">
      <div className="orbit-center">
        <span>MY</span>
        <strong>SKILLS</strong>
        <div className="center-line" />
        <small>TECHNOLOGY · ANALYSIS · DESIGN</small>
      </div>

      {skillOrbits.map((orbit) => (
        <div className={`orbit-ring ${orbit.className}`} key={orbit.className}>
          {orbit.skills.map((skill, index) => {
            const Icon = skill.icon;

            return (
              <div
                className="orbit-icon"
                key={skill.name}
                style={{
                  '--icon-index': index,
                  '--icon-count': orbit.skills.length,
                  '--icon-color': skill.color,
                } as React.CSSProperties}
              >
                <div className="orbit-icon-inner">
                  <Icon />
                  <span className="orbit-tooltip">{skill.name}</span>
                </div>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  </section>
);

export default Skills;
