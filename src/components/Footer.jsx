
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <p>
          © {new Date().getFullYear()} Sualih Mohammedamin Mehdi.
          All rights reserved.
        </p>

        <a href="#home">Back to Top ↑</a>
      </div>
    </footer>
  );
}

export default Footer;
