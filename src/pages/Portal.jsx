import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ContactSection from '../components/ContactSection';
import usePageSetup from '../usePageSetup';
import { homeLinks } from '../links';

export default function Portal() {
  usePageSetup('Panchhi Royal Palace | Welcome');

  return (
    <>
      <Navbar links={[]} brand="Panchhi Banquets" cta="call" />

      <section className="hero portal-hero">
        <div className="hero-overlay">
          <h1>Panchhi Banquets</h1>
          <p className="portal-tagline">Two distinctive venues. <br></br>Countless unforgettable memories.</p>
          <div className="hero-actions portal-actions">
            <Link to="/panchhi-royal-palace" className="portal-action portal-action-existing">
              <svg className="portal-action-icon portal-palace-icon" viewBox="0 0 72 56" aria-hidden="true">
                <path d="M36 4v5m-2 0h4" />
                <path d="M18 20 36 11l18 9v4H18z" />
                <path d="M13 24h46v4H13zM10 48h52M13 51h46" />
                <path d="M17 28v18m38-18v18M20 28v18m32-18v18" />
                <path d="M27 28v18m18-18v18M30 46V34a6 6 0 0 1 12 0v12" />
                <path d="M33 35a3 3 0 0 1 6 0v11h-6z" />
              </svg>
              <span className="portal-action-name">Panchhi<br />Royal Palace</span>
              <i className="fa-solid fa-arrow-right portal-action-arrow" aria-hidden="true"></i>
            </Link>
            <Link to="/the-atrium" className="portal-action">
              <svg className="portal-action-icon portal-atrium-icon" viewBox="0 0 72 56" aria-hidden="true">
                <path d="M10 49V28C10 14 21 5 36 2c15 3 26 12 26 26v21h-6V28c0-11-8-18-20-21-12 3-20 10-20 21v21z" />
                <path d="M20 49V29c0-9 6-15 16-18 10 3 16 9 16 18v20h-6V29c0-6-4-10-10-12-6 2-10 6-10 12v20z" />
                <path d="M30 49V30c0-3 2-5 6-7 4 2 6 4 6 7v19" />
              </svg>
              <span className="portal-action-name">The Atrium</span>
              <span className="portal-action-status">Opening<br />Soon</span>
              <i className="fa-solid fa-arrow-right portal-action-arrow" aria-hidden="true"></i>
            </Link>
          </div>
        </div>
      </section>

      <ContactSection />
      <Footer
        links={[{ to: '/contact', label: 'Contact Us' }]}
        brand="Panchhi Banquets"
        showSocial={false}
      />
    </>
  );
}
