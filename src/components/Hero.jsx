
import './Hero.css';

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">

        <p className="hero-label">
          ELECTRICAL & COMPUTER ENGINEERING STUDENT
        </p>

        <h1>
          Sualih Mohammedamin Mehdi
        </h1>

        <h2>
          Aspiring Frontend Developer
        </h2>

        <p className="hero-description">
          Engineering student at Addis Ababa Science
          and Technology University with a strong
          interest in software development and modern
          web technologies. Focused on building clean,
          responsive, and user-friendly digital
          experiences.
        </p>

        <div className="hero-buttons">

          <a href="#projects" className="primary-btn">
            View Projects
          </a>

          <a href="#contact" className="secondary-btn">
            Get in Touch
          </a>

        </div>

        <p className="hero-location">
          Based in Addis Ababa, Ethiopia
        </p>

      </div>
    </section>
  );
}

export default Hero;
