import AtriumNavbar from '../components/atrium/Navbar';
import AtriumFooter from '../components/atrium/Footer';
import AtriumContactSection from '../components/atrium/ContactSection';
import usePageSetup from '../usePageSetup';

export default function Atrium() {
  usePageSetup('The Atrium');

  return (
    <>
      <AtriumNavbar />

      <section className="hero atrium-hero" aria-label="The Atrium" />

      <AtriumContactSection />
      <AtriumFooter />
    </>
  );
}
