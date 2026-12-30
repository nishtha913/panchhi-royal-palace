import PalaceNavbar from '../components/palace/Navbar';
import PalaceFooter from '../components/palace/Footer';
import usePageSetup from '../usePageSetup';
import { pageLinks } from '../links';

const images = Array.from({ length: 22 }, (_, i) => `/images/gallery_page/grid-${i + 1}.jpeg`);

export default function Gallery() {
  usePageSetup('Gallery | Panchhi Royal Palace', 'coloured-page');

  return (
    <>
      <PalaceNavbar links={pageLinks} cta="book" />

      {/* ================= GALLERY TITLE ================= */}

      <section className="gallery-section">
        <h2 className="gallery-title">GALLERY</h2>

        <div className="gallery-grid">
          {images.map(src => (
            <img key={src} src={src} />
          ))}
        </div>
      </section>

      <PalaceFooter links={pageLinks} />
    </>
  );
}
