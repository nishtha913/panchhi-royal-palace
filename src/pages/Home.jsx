import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import usePageSetup from '../usePageSetup';
import { homeLinks } from '../links';
import { MAP_SRC } from '../map';

// TODO: replace these placeholders with real guest reviews before going live
const stats = [
  { value: '500–2000', label: 'Guest Capacity' },
  { value: '130+', label: 'Cars Parking' },
  { value: '6', label: 'Event Types' },
  { value: 'Indoor & Outdoor', label: 'Venue Spaces' },
];

const testimonials = [
  { quote: 'Attended wedding at Panchhi Royal Palace they had royal setup for mandap and catering. Food tasted pretty awesome. One of the best catering I have tasted in Rohtak. Whole banquet gives you luxury vibes. Best wedding venue to get married in Rohtak.', name: 'Hardeep Singh' },
  { quote: 'It was a fantastic arrangements and management in the Royal Palace. All staff remains cooperative spcially Hardip. We will keep in touch for the next event. Very very thanks!', name: 'Raj Singh' },
  { quote: 'It is a very nice palace for a wedding. The decoration is also very lovely and the bridal entry was also very lovely.', name: 'Sumetra Devi' },
];

const tourEmbeds = [
  '!4v1797179082062!6m8!1m7!1sCAoSHENJQUJJaENieEN0NEh1eHlYbzFZMFJUTUxZYkU.!2m2!1d28.94234899476572!2d76.60700133611094!3f180!4f10!5f0.7820865974627469',
  '!4v1797179438356!6m8!1m7!1sCAoSHENJQUJJaEJpd2dGVlJpalBMRHB2YWRLRllvd1I.!2m2!1d28.94233853763074!2d76.60694086030068!3f359.88742!4f0!5f0.7820865974627469',
  '!4v1797179455960!6m8!1m7!1sCAoSHENJQUJJaEJmNlk5SVVDNVF0cFZtX2RLUnVfMkY.!2m2!1d28.94233782524778!2d76.60687932657514!3f0!4f0!5f0.7820865974627469',
  '!4v1797179471442!6m8!1m7!1snTHgluwxeRF5Rl_6fPJ0dw!2m2!1d28.94246447142744!2d76.60694130108656!3f200.89638!4f0!5f0.7820865974627469',
  '!4v1797179488377!6m8!1m7!1sCAoSHENJQUJJaEFfeHl5U0pWODVxWnNUcFIxTlJuNDc.!2m2!1d28.94235179928444!2d76.60675766955205!3f280!4f0!5f0.7820865974627469',
  '!4v1797179502141!6m8!1m7!1sCAoSHENJQUJJaEJsUnpiWldhYUpEcURsY3ZPUWowMGU.!2m2!1d28.94244484718889!2d76.60686513326176!3f359.88742!4f0!5f0.7820865974627469',
  '!4v1797179527829!6m8!1m7!1sCAoSHENJQUJJaENNMVFPaDlWcFZ4SzBESFZWc0hJM04.!2m2!1d28.94233990262325!2d76.60681779281997!3f80!4f0!5f0.7820865974627469',
  '!4v1797179541745!6m8!1m7!1sCAoSHENJQUJJaEJVNXl3U3FMNV95VXZzc0tpYVR3MXA.!2m2!1d28.94249876945252!2d76.60686557404792!3f220!4f20!5f0.7820865974627469',
  '!4v1797179556427!6m8!1m7!1sCAoSHENJQUJJaEJPeGo0OW9XS2YzLTJ5NzFYUmNGSW0.!2m2!1d28.94233782524778!2d76.60687932657514!3f60!4f20!5f0.7820865974627469',
  '!4v1797179566795!6m8!1m7!1sCAoSHENJQUJJaERzMl9uTTRhTEc4WGNUZV9GUXdfdXA.!2m2!1d28.94239133178397!2d76.60687218584003!3f0!4f0!5f0.7820865974627469',
  '!4v1797179580340!6m8!1m7!1sCAoSHENJQUJJaEI4cDZUZ1Nfa1hRRklQbm53d2RtUWc.!2m2!1d28.94240248366884!2d76.60677873914622!3f40!4f0!5f0.7820865974627469',
  '!4v1797179592874!6m8!1m7!1sCAoSHENJQUJJaEJKU21VVlN3N3hGb1A4QkZVRDFDb2U.!2m2!1d28.94233782524778!2d76.60687932657514!3f119.88746!4f0.11253999999999564!5f0.7820865974627469',
];

export default function Home() {
  const [activeTour, setActiveTour] = useState(0);
  const [isTourExpanded, setIsTourExpanded] = useState(false);
  usePageSetup('Panchhi Royal Palace');

  useEffect(() => {
    if (!isTourExpanded) return undefined;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = event => {
      if (event.key === 'Escape') setIsTourExpanded(false);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isTourExpanded]);

  return (
    <>
      <Navbar links={homeLinks} cta="call" />

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-overlay">
          <h1>Make Your Celebration<br />Truly Royal</h1>
          <p>Where Dreams Meet Grandeur at Rohtak's Premier Wedding Destination</p>
          <div className="hero-actions">
            <Link to="/contact" className="btn-primary"><i className="fa-solid fa-calendar"></i> Book Your Date</Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats">
        {stats.map(stat => (
          <div key={stat.label} className="stat">
            <div className="stat-value">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </section>

      {/* Gallery */}
      <section id="gallery" className="section home-gallery">
        <h2>Our Stunning Venue</h2>
        <p className="section-subtitle">Explore the spaces where memories are made</p>

        <div className="gallery-grid">
          <img src="/images/hero-bg.jpeg" />
          <img src="/images/home-grid-2.jpeg" />
          <img src="/images/home-grid-4.jpeg" />
        </div>

        <div className="gallery-cta">
          <Link to="/gallery" className="cta-btn"><i className="fa-solid fa-images"></i>View Full Gallery</Link>
        </div>
      </section>

      {/* 360° Virtual Tour */}
      <section className="section">
        <h2>Explore Our Venue in 360°</h2>
        <p className="section-subtitle">Take an immersive tour of Panchhi Royal Palace</p>
        <div className="tour-carousel">
          <div className="map-container">
            <iframe
              src={`https://www.google.com/maps/embed?pb=${tourEmbeds[activeTour]}`}
              title={`360° virtual tour view ${activeTour + 1} of ${tourEmbeds.length}`}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin">
            </iframe>
            <button
              type="button"
              className="tour-expand"
              onClick={() => setIsTourExpanded(true)}
              aria-label="Expand 360° view to full screen">
              <i className="fa-solid fa-expand"></i>
            </button>
          </div>
          <div className="tour-controls">
            <button
              type="button"
              className="tour-control"
              onClick={() => setActiveTour(index => (index - 1 + tourEmbeds.length) % tourEmbeds.length)}
              aria-label="Previous 360° view">
              <i className="fa-solid fa-arrow-left"></i>
            </button>
            <span className="tour-count" aria-live="polite">
              View {activeTour + 1} of {tourEmbeds.length}
            </span>
            <button
              type="button"
              className="tour-control"
              onClick={() => setActiveTour(index => (index + 1) % tourEmbeds.length)}
              aria-label="Next 360° view">
              <i className="fa-solid fa-arrow-right"></i>
            </button>
          </div>
        </div>
        {isTourExpanded && (
          <div className="tour-fullscreen" role="dialog" aria-modal="true" aria-label="Expanded 360° venue tour">
            <iframe
              src={`https://www.google.com/maps/embed?pb=${tourEmbeds[activeTour]}`}
              title={`Expanded 360° virtual tour view ${activeTour + 1} of ${tourEmbeds.length}`}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin">
            </iframe>
            <button
              type="button"
              className="tour-fullscreen-close"
              onClick={() => setIsTourExpanded(false)}
              aria-label="Close full-screen 360° view">
              <i className="fa-solid fa-xmark"></i>
            </button>
            <div className="tour-fullscreen-controls">
              <button
                type="button"
                className="tour-control"
                onClick={() => setActiveTour(index => (index - 1 + tourEmbeds.length) % tourEmbeds.length)}
                aria-label="Previous 360° view">
                <i className="fa-solid fa-arrow-left"></i>
              </button>
              <span className="tour-fullscreen-count">View {activeTour + 1} of {tourEmbeds.length}</span>
              <button
                type="button"
                className="tour-control"
                onClick={() => setActiveTour(index => (index + 1) % tourEmbeds.length)}
                aria-label="Next 360° view">
                <i className="fa-solid fa-arrow-right"></i>
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="section dark">
        <h2>What Our Guests Say</h2>

        <div className="testimonial-grid">
          {testimonials.map((t, i) => (
            <div key={i} className="testimonial fade-in">
              <div className="quote-mark">&ldquo;</div>
              <blockquote>{t.quote}</blockquote>
              <div className="testimonial-name">{t.name}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Enquiry */}
      <section className="enquiry-cta">
        <div className="enquiry-overlay">
          <h2>Plan Your Royal Celebration</h2>
          <p>Fill out the form and our team will contact you within 24 hours</p>

          <Link to="/contact" className="cta-btn">
            <i className="fa-solid fa-envelope"></i>
            Enquire Now
          </Link>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section contact">
        <div className="contact-info">
          <h2>Get in Touch</h2>
          <p className="contact-item"><i className="fa-solid fa-location-dot"></i> <span>Chamaria Road, Near Makrauli Toll Plaza, Rohtak</span></p>
          <p className="contact-item"><i className="fa-solid fa-phone"></i> <span>+91-84108-55000</span></p>
          <a href="mailto:palacepanchhiroyal@gmail.com" className="contact-item">
            <i className="fa-solid fa-envelope"></i>
            <span>palacepanchhiroyal@gmail.com</span>
          </a>
        </div>

        <div className="map-container">
          <iframe
            src={MAP_SRC}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade">
          </iframe>
        </div>
      </section>

      <Footer links={homeLinks} />

      {/* WhatsApp Chat */}
      <a
        href="https://wa.me/917450059009"
        className="whatsapp-btn"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp">
        <i className="fa-brands fa-whatsapp"></i> Chat Now
      </a>
    </>
  );
}
