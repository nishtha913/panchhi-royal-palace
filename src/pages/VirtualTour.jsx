import { useEffect, useState } from 'react';
import PalaceNavbar from '../components/palace/Navbar';
import PalaceFooter from '../components/palace/Footer';
import usePageSetup from '../usePageSetup';
import { pageLinks } from '../links';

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

export default function VirtualTour() {
  const [activeTour, setActiveTour] = useState(0);
  const [isTourExpanded, setIsTourExpanded] = useState(false);
  usePageSetup('360° Virtual Tour | Panchhi Royal Palace', 'coloured-page');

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
      <PalaceNavbar links={pageLinks} cta="book" />
      <section className="section virtual-tour-page">
        <h1 className="page-title">360° VIRTUAL TOUR</h1>
        <p className="section-subtitle">Explore Panchhi Royal Palace</p>

        <div className="tour-grid">
          {tourEmbeds.map((embed, index) => (
            <div className="tour-grid-item" key={embed}>
              <div className="map-container">
                <iframe
                  src={`https://www.google.com/maps/embed?pb=${embed}`}
                  title={`360° venue view ${index + 1}`}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin">
                </iframe>
                <button
                  type="button"
                  className="tour-open"
                  onClick={() => {
                    setActiveTour(index);
                    setIsTourExpanded(true);
                  }}
                  aria-label={`Expand 360° view ${index + 1}`}>
                </button>
              </div>
              <p className="tour-grid-caption">View {index + 1}</p>
            </div>
          ))}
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
      <PalaceFooter links={pageLinks} />
    </>
  );
}
