import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

export default function PalaceNavbar({ links, cta = 'book' }) {
  const [open, setOpen] = useState(false);
  const [compactNav, setCompactNav] = useState(false);
  const menuRef = useRef(null);
  const headerRef = useRef(null);
  const logoRef = useRef(null);
  const desktopNavRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    const header = headerRef.current;
    const update = () =>
      document.documentElement.style.setProperty('--nav-h', `${header.offsetHeight}px`);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const header = headerRef.current;
    const logo = logoRef.current;
    const desktopNav = desktopNavRef.current;
    const ctaButton = ctaRef.current;
    if (!header || !logo || !desktopNav || !ctaButton) return undefined;

    const updateLayout = () => {
      const styles = window.getComputedStyle(header);
      const horizontalPadding =
        parseFloat(styles.paddingLeft) + parseFloat(styles.paddingRight);
      const availableWidth =
        header.clientWidth - logo.offsetWidth - ctaButton.offsetWidth - horizontalPadding;
      setCompactNav(
        window.matchMedia('(max-width: 1024px)').matches ||
        desktopNav.scrollWidth > availableWidth
      );
    };

    updateLayout();
    const observer = new ResizeObserver(updateLayout);
    observer.observe(header);
    observer.observe(logo);
    observer.observe(desktopNav);
    observer.observe(ctaButton);
    window.addEventListener('resize', updateLayout);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateLayout);
    };
  }, [links.length]);

  const maxHeight = open ? '700px' : '0';

  return (
    <header className={`navbar palace-navbar${compactNav ? ' navbar-compact' : ''}`} ref={headerRef}>
      <div className="logo" ref={logoRef}>Panchhi Royal Palace</div>

      <nav className="desktop-nav" ref={desktopNavRef}>
        {links.map(link => (
          <NavLink key={link.to} to={link.to} end>{link.label}</NavLink>
        ))}
        <details className="venues-dropdown">
          <summary>Our Venues <i className="fa-solid fa-chevron-down" aria-hidden="true"></i></summary>
          <div className="venues-dropdown-menu">
            <NavLink to="/">Panchhi Banquets</NavLink>
            <NavLink to="/panchhi-royal-palace">Panchhi Royal Palace</NavLink>
            <NavLink to="/the-atrium">The Atrium</NavLink>
          </div>
        </details>
      </nav>

      <div className="palace-nav-actions">
        {cta === 'call' ? (
          <a href="tel:+918410855000" className="call-btn" ref={ctaRef}>
            <i className="fa-solid fa-phone"></i> Call Now
          </a>
        ) : (
          <Link to="/contact" className="call-btn" ref={ctaRef}>
            <i className="fa-solid fa-calendar"></i> Book Now
          </Link>
        )}

        {compactNav && (
          <button className="menu-toggle" aria-label="Menu" onClick={() => setOpen(value => !value)}>
            <i className={open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'}></i>
          </button>
        )}
      </div>

      {compactNav && (
        <>
          <div
            ref={menuRef}
            className={open ? 'mobile-menu show' : 'mobile-menu'}
            style={{ maxHeight }}
          >
            {links.map(link => (
              <NavLink key={link.to} to={link.to} end onClick={() => setOpen(false)}>
                {link.label}
              </NavLink>
            ))}
            <div className="mobile-venues">
              <details>
                <summary>Our Venues <i className="fa-solid fa-chevron-down" aria-hidden="true"></i></summary>
                <NavLink to="/" onClick={() => setOpen(false)}>Panchhi Banquets</NavLink>
                <NavLink to="/panchhi-royal-palace" onClick={() => setOpen(false)}>Panchhi Royal Palace</NavLink>
                <NavLink to="/the-atrium" onClick={() => setOpen(false)}>The Atrium</NavLink>
              </details>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
