import { useEffect, useRef, useState } from 'react';
import { NavLink } from 'react-router-dom';

export default function BanquetsNavbar() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const headerRef = useRef(null);

  useEffect(() => {
    const header = headerRef.current;
    const update = () =>
      document.documentElement.style.setProperty('--nav-h', `${header.offsetHeight}px`);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  const maxHeight = open ? '700px' : '0';

  return (
    <header className="navbar banquets-navbar" ref={headerRef}>
      <div className="logo">Panchhi Banquets</div>
      <nav className="desktop-nav">
        <details className="venues-dropdown">
          <summary>Our Venues <i className="fa-solid fa-chevron-down" aria-hidden="true"></i></summary>
          <div className="venues-dropdown-menu">
            <NavLink to="/">Panchhi Banquets</NavLink>
            <NavLink to="/panchhi-royal-palace">Panchhi Royal Palace</NavLink>
            <NavLink to="/the-atrium">The Atrium</NavLink>
          </div>
        </details>
      </nav>
      <a href="tel:+918410855000" className="call-btn">
        <i className="fa-solid fa-phone"></i> Call Now
      </a>
      <button className="menu-toggle" aria-label="Menu" onClick={() => setOpen(value => !value)}>
        <i className={open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'}></i>
      </button>
      <div
        ref={menuRef}
        className={open ? 'mobile-menu show' : 'mobile-menu'}
        style={{ maxHeight }}
      >
        <div className="mobile-venues">
          <details>
            <summary>Our Venues <i className="fa-solid fa-chevron-down" aria-hidden="true"></i></summary>
            <NavLink to="/" onClick={() => setOpen(false)}>Panchhi Banquets</NavLink>
            <NavLink to="/panchhi-royal-palace" onClick={() => setOpen(false)}>Panchhi Royal Palace</NavLink>
            <NavLink to="/the-atrium" onClick={() => setOpen(false)}>The Atrium</NavLink>
          </details>
        </div>
      </div>
    </header>
  );
}
