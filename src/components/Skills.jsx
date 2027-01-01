
import './Skills.css';

function Skills() {
  const skills = [
    {
      name: 'HTML5',
      category: 'Web Structure',
      symbol: 'HTML'
    },
    {
      name: 'CSS3',
      category: 'Web Styling',
      symbol: 'CSS'
    },
    {
      name: 'JavaScript',
      category: 'Programming Language',
      symbol: 'JS'
    },
    {
      name: 'React',
      category: 'Frontend Library',
      symbol: 'RE'
    },
    {
      name: 'Git',
      category: 'Version Control',
      symbol: 'GT'
    },
    {
      name: 'GitHub',
      category: 'Code Hosting',
      symbol: 'GH'
    }
  ];

  return (
    <section className="skills" id="skills">

      <div className="skills-container">

        <div className="skills-heading">
          <span className="section-label">
            02 — TECHNICAL SKILLS
          </span>

          <h2>Technologies & Tools</h2>

          <p>
            Technologies I'm learning and using to
            build modern web experiences.
          </p>
        </div>

        <div className="skills-grid">

          {skills.map((skill) => (
            <div className="skill-card" key={skill.name}>

              <div className="skill-symbol">
                {skill.symbol}
              </div>

              <h3>{skill.name}</h3>

              <p>{skill.category}</p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Skills;
