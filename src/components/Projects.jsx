
import './Projects.css';

function Projects() {
  const projects = [
    {
      title: 'Todo List App',
      description:
        'A task management application built with React. Users can add, delete, and track tasks.',
      technologies: ['React', 'CSS', 'JavaScript']
    },
    {
      title: 'Rock Paper Scissors',
      description:
        'An interactive game built with JavaScript, featuring user input and computer-generated moves.',
      technologies: ['HTML', 'CSS', 'JavaScript']
    },
    {
      title: 'React Chatbot',
      description:
        'A chatbot interface built with React to practice components, state, and user interaction.',
      technologies: ['React', 'CSS', 'JavaScript']
    }
  ];

  return (
    <section className="projects" id="projects">
      <div className="projects-container">
        <div className="projects-heading">
          <span className="section-label">
            03 — SELECTED WORK
          </span>

          <h2>Projects I've Built</h2>

          <p>
            A selection of projects that demonstrate
            my learning and development journey.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <div className="project-card" key={project.title}>
              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="project-technologies">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
