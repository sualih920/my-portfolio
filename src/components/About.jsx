
import './About.css';

function About() {
  return (
    <section className="about" id="about">

      <div className="about-container">

        <div className="about-heading">
          <span className="section-label">
            01 — ABOUT ME
          </span>

          <h2>
            A little about my journey.
          </h2>

          <p>
            Engineering mindset. Creative thinking.
            Continuous growth.
          </p>
        </div>

        <div className="about-content">

          <div className="about-text">

            <h3>
              Building a foundation in engineering
              and technology.
            </h3>

            <p>
              I'm Sualih Mohammedamin Mehdi, an
              Electrical and Computer Engineering
              student at Addis Ababa Science and
              Technology University. My academic
              journey has strengthened my interest
              in technology, problem-solving, and
              understanding how systems work.
            </p>

            <p>
              Alongside my engineering studies,
              I'm developing my skills in frontend
              development, particularly JavaScript
              and React. I enjoy learning by building
              projects and turning ideas into useful
              digital experiences.
            </p>

          </div>

          <div className="about-cards">

            <div className="about-card">
              <div className="about-icon">
                <span>01</span>
              </div>

              <h4>Education</h4>

              <p>
                Electrical & Computer Engineering
              </p>

              <small>
                Addis Ababa Science and Technology
                University
              </small>
            </div>

            <div className="about-card">
              <div className="about-icon">
                <span>02</span>
              </div>

              <h4>Development</h4>

              <p>Frontend Development</p>

              <small>
                Exploring JavaScript, React and
                modern web technologies.
              </small>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default About;
