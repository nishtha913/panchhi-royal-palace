import AtriumNavbar from '../components/atrium/Navbar';
import AtriumFooter from '../components/atrium/Footer';
import usePageSetup from '../usePageSetup';

export default function Atrium() {
  usePageSetup('The Atrium');

  return (
    <>
      <AtriumNavbar />

      <section className="hero atrium-hero" aria-label="The Atrium" />

      <AtriumFooter />
    </>
  );
}
