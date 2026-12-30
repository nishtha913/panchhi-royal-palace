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
      <div className="map-container">
        <iframe
          src={MAP_SRC}
          title="Panchhi Banquets location"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade">
        </iframe>
      </div>
    </section>
  );
}
