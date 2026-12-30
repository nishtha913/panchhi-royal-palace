import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

/* cta: "call" (Call Now → phone) or "book" (Book Now → contact page) */
export default function Navbar({
  links,
  cta = 'book',
  brand = 'Panchhi Royal Palace',
  showVenues = true,
}) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const headerRef = useRef(null);

  // Expose navbar height so the hero can fill the rest of the screen
  useEffect(() => {
    const header = headerRef.current;
    const update = () =>
      document.documentElement.style.setProperty('--nav-h', header.offsetHeight + 'px');
    update();
    const observer = new ResizeObserver(update);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  const maxHeight = open && menuRef.current ? menuRef.current.scrollHeight + 'px' : '0';

  return (
    <header className="navbar" ref={headerRef}>
      <div className="logo">{brand}</div>

      {/* Desktop Nav */}
      {(links.length > 0 || showVenues) && (
        <nav className="desktop-nav">
          {links.map(link => (
            <NavLink key={link.to} to={link.to} end>{link.label}</NavLink>
          ))}
          {showVenues && (
            <details className="venues-dropdown">
              <summary>Our Venues <i className="fa-solid fa-chevron-down" aria-hidden="true"></i></summary>
              <div className="venues-dropdown-menu">
                <NavLink to="/">Panchhi Banquets</NavLink>
                <NavLink to="/panchhi-royal-palace">Panchhi Royal Palace</NavLink>
                <NavLink to="/the-atrium">The Atrium</NavLink>
              </div>
            </details>
          )}
        </nav>
      )}

      {cta === 'call' ? (
        <a href="tel:+918410855000" className="call-btn">
          <i className="fa-solid fa-phone"></i> Call Now
        </a>
      ) : (
        <Link to="/contact" className="call-btn">
          <i className="fa-solid fa-calendar"></i> Book Now
        </Link>
      )}

      {(links.length > 0 || showVenues) && (
        <>
          {/* Hamburger */}
          <button className="menu-toggle" aria-label="Menu" onClick={() => setOpen(o => !o)}>
            <i className={open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'}></i>
          </button>

          {/* Mobile Dropdown Menu */}
          <div
            ref={menuRef}
            className={open ? 'mobile-menu show' : 'mobile-menu'}
            style={{ maxHeight }}
          >
            {links.map(link => (
              <NavLink key={link.to} to={link.to} end onClick={() => setOpen(false)}>{link.label}</NavLink>
            ))}
            {showVenues && (
              <div className="mobile-venues">
                <span>Our Venues</span>
                <NavLink to="/" onClick={() => setOpen(false)}>Panchhi Banquets</NavLink>
                <NavLink to="/panchhi-royal-palace" onClick={() => setOpen(false)}>Panchhi Royal Palace</NavLink>
                <NavLink to="/the-atrium" onClick={() => setOpen(false)}>The Atrium</NavLink>
              </div>
            )}
          </div>
        </>
      )}
    </header>
  );
}
