import { MAP_SRC } from '../../map';

export default function BanquetsContactSection() {
  return (
    <section id="contact" className="section contact banquets-contact">
      <div className="contact-info">
        <h2>Get in Touch</h2>
        <p className="contact-item"><i className="fa-solid fa-location-dot"></i> <span>Chamaria Road, Near Makrauli Toll Plaza, Rohtak</span></p>
        <p className="contact-item"><i className="fa-solid fa-phone"></i> <span>+91-84108-55000</span></p>
        <a href="mailto:palacepanchhiroyal@gmail.com" className="contact-item">
          <i className="fa-solid fa-envelope"></i>
          <span>palacepanchhiroyal@gmail.com</span>
        </a>
      </div>

      <div className="banquets-location-grid">
        <article className="banquets-location">
          <h3>Panchhi Royal Palace</h3>
          <div className="map-container">
            <iframe
              src={MAP_SRC}
              title="Panchhi Royal Palace location"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin">
            </iframe>
          </div>
        </article>

        <article className="banquets-location">
          <h3>The Atrium</h3>
          <div className="map-container">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3491.499751133564!2d76.6054467!3d28.9428982!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d8f5154dea593%3A0x347364009a674db6!2sTHE%20ATRIUM%20BY%20PANCHHI%20BANQUETS!5e0!3m2!1sen!2sin!4v1798636706379!5m2!1sen!2sin"
              title="The Atrium by Panchhi Banquets location"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin">
            </iframe>
          </div>
        </article>
      </div>
    </section>
  );
}
