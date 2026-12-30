import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import PalaceNavbar from '../components/palace/Navbar';
import PalaceFooter from '../components/palace/Footer';
import usePageSetup from '../usePageSetup';
import { contactPageLinks } from '../links';
import { MAP_SRC } from '../map';

const today = () => new Date().toISOString().split('T')[0];

/* ===============================
   ENQUIRY FORM
=============================== */

function EnquiryForm() {
  const formRef = useRef(null);
  const [sending, setSending] = useState(false);
  const [otherEvent, setOtherEvent] = useState(false);

  const handleSubmit = e => {
    e.preventDefault();
    const form = formRef.current;
    form.classList.add('submitted');

    if (
      !form.elements.name.value.trim() ||
      !form.elements.phone.value.trim() ||
      !form.elements.venue.value ||
      !form.elements.date.value ||
      !form.elements.eventType.value.trim() ||
      !form.elements.guests.value
    ) {
      alert("Please fill all required fields marked with *");
      return;
    }

    setSending(true);

    emailjs.sendForm(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      form
    )
    .then(() => {
      alert("Thank you! Your enquiry has been sent.");
      form.reset();
      form.classList.remove('submitted');
      setOtherEvent(false);
    })
    .catch((error) => {
      console.error(error);
      alert("Something went wrong. Please try again.");
    })
    .finally(() => {
      setSending(false);
    });
  };

  return (
    <form id="enquiryForm" ref={formRef} noValidate onSubmit={handleSubmit}>

      <div className="form-row">
        <input type="text" name="name" placeholder="Full Name *" required />
        <input type="tel" name="phone" placeholder="Mobile Number *" required />
      </div>

      <div className="form-row">
        <input type="email" name="email" placeholder="Email Address" />
        <select name="venue" required defaultValue="">
          <option value="">Venue *</option>
          <option value="Panchhi Royal Palace">Panchhi Royal Palace</option>
          <option value="The Atrium">The Atrium</option>
        </select>
      </div>

      <div className="form-row form-row-three">
        <input type="date" name="date" required min={today()} defaultValue={today()} />
        {/* When "Other" is picked, the text box below carries the eventType value instead */}
        <select
          name={otherEvent ? 'eventTypeChoice' : 'eventType'}
          required
          defaultValue=""
          onChange={e => setOtherEvent(e.target.value === 'Other')}
        >
          <option value="">Event Type *</option>
          <option>Wedding</option>
          <option>Reception</option>
          <option>Engagement</option>
          <option>Corporate Event</option>
          <option>Birthday</option>
          <option>Other</option>
        </select>
        <input type="number" name="guests" placeholder="Expected Guests *" required />
      </div>

      {otherEvent && (
        <input type="text" name="eventType" placeholder="Please specify event type *" required autoFocus />
      )}

      <textarea name="message" placeholder="Message / Special Requirements"></textarea>

      <button type="submit" disabled={sending}>{sending ? 'Sending...' : 'Submit Enquiry'}</button>

    </form>
  );
}

export default function Contact() {
  usePageSetup('Contact Us | Panchhi Royal Palace');

  return (
    <>
      <PalaceNavbar links={contactPageLinks} cta="call" />

      {/* ================= CONTACT TITLE ================= */}

      <section className="contact-title section">
        <h2>Contact Us</h2>
      </section>

      {/* ================= ENQUIRY FORM ================= */}

      <section id="enquiry" className="enquiry">
        <div className="enquiry-box fade-in">
          <h2>Plan Your Royal Celebration</h2>
          <p>Fill out the form and our team will contact you within 24 hours</p>

          <EnquiryForm />
        </div>
      </section>

      {/* ================= GET IN TOUCH ================= */}

      <section id="contact" className="contact">
        <div className="contact-info">
          <h2>Get in Touch</h2>

          <p className="contact-item">
            <i className="fa-solid fa-location-dot"></i>
            <span>Chamaria Road, Near Makrauli Toll Plaza, Rohtak</span>
          </p>

          <p className="contact-item">
            <i className="fa-solid fa-phone"></i>
            <span>+91-84108-55000</span>
          </p>

          <p className="contact-item">
            <i className="fa-solid fa-envelope"></i>
            <span>palacepanchhiroyal@gmail.com</span>
          </p>
        </div>

        <div className="map-container">
          <iframe src={MAP_SRC} loading="lazy"></iframe>
        </div>
      </section>

      <PalaceFooter links={contactPageLinks} />
    </>
  );
}
