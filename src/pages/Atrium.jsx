import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import usePageSetup from '../usePageSetup';

export default function Atrium() {
  usePageSetup('The Atrium | Panchhi Royal Palace');

  return (
    <>
      <Navbar links={[]} brand="The Atrium" cta="call" />

      <section className="hero atrium-hero" aria-label="The Atrium" />

      <Footer
        links={[{ to: '/contact', label: 'Contact Us' }]}
        brand="The Atrium"
        instagramUrl="https://www.instagram.com/_theatrium?knvt=MTdvOWh0ejA3YjIz"
        showFacebook={false}
      />
    </>
  );
}
