
import './Contact.css';

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-container">

        <span className="section-label">
          04 — GET IN TOUCH
        </span>

        <h2>Let's Connect</h2>

        <p className="contact-description">
          I'm interested in learning, collaborating,
          and exploring opportunities in frontend
          development. Feel free to reach out.
        </p>

        <div className="contact-details">

          <div className="contact-item">
            <span>Email</span>
            <a href="mailto:sualihmamin489@gmail.com">
              sualihmamin489@gmail.com
            </a>
          </div>

          <div className="contact-item">
            <span>Location</span>
            <p>Addis Ababa, Ethiopia</p>
          </div>

          <div className="contact-item">
            <span>Professional Profile</span>
            <a
              href="https://www.linkedin.com/in/sualih-m-8b9868335"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn Profile
            </a>
          </div>

        </div>

        <a
          href="mailto:sualihmamin489@gmail.com"
          className="contact-button"
        >
          Send Me an Email
        </a>

      </div>
    </section>
  );
}

export default Contact;
