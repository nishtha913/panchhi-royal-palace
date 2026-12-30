import { Link } from 'react-router-dom';

export default function AtriumFooter() {
  return (
    <footer className="atrium-footer">
      <div>
        <h3>The Atrium</h3>
        <p>A new destination from Panchhi Banquets</p>
      </div>

      <div>
        <h4>Our Venues</h4>
        <Link to="/">Panchhi Banquets</Link>
        <Link to="/panchhi-royal-palace">Panchhi Royal Palace</Link>
        <Link to="/the-atrium">The Atrium</Link>
      </div>

      <div>
        <h4>Quick Links</h4>
        <Link to="/contact">Contact Us</Link>
      </div>

      <div>
        <h4>Follow Us</h4>
        <a
          href="https://www.instagram.com/_theatrium?knvt=MTdvOWh0ejA3YjIz"
          target="_blank"
          rel="noopener noreferrer">
          Instagram
        </a>
      </div>
    </footer>
  );
}
