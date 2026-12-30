import { Link } from 'react-router-dom';

export default function BanquetsFooter() {
  return (
    <footer className="banquets-footer">
      <div>
        <h3>Panchhi Banquets</h3>
        <p>Two distinctive venues. Countless unforgettable memories.</p>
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
    </footer>
  );
}
