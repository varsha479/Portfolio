import "./Skills.css";
import { skills } from "../../data/skills";

function Skills() {
  return (
    <section id="skills" className="skills">
      <h2>Skills</h2>

      <div className="skills-grid">

        <div className="skill-card">
          <h3>Frontend</h3>

          {skills.frontend.map((skill) => (
            <p key={skill}>{skill}</p>
          ))}
        </div>

        <div className="skill-card">
          <h3>Backend</h3>

          {skills.backend.map((skill) => (
            <p key={skill}>{skill}</p>
          ))}
        </div>

        <div className="skill-card">
          <h3>Database</h3>

          {skills.database.map((skill) => (
            <p key={skill}>{skill}</p>
          ))}
        </div>

        <div className="skill-card">
          <h3>Tools</h3>

          {skills.tools.map((skill) => (
            <p key={skill}>{skill}</p>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;