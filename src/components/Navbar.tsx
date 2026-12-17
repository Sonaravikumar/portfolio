import { useState, useEffect } from "react";
import { createPortal } from "react-dom";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#roadmap", label: "Roadmap" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#architecture", label: "Architecture" },
  { href: "#certifications", label: "Certifications" },
  { href: "#contact", label: "Contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("");

  // Close menu on resize (to desktop)
  useEffect(() => {
    const close = () => {
      if (window.innerWidth > 1120) setMenuOpen(false);
    };
    window.addEventListener("resize", close);
    return () => window.removeEventListener("resize", close);
  }, []);

  // Track scroll state, progress bar, and active section
  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0);

      // Determine active section
      const offset = 140;
      let current = "";
      for (const link of navLinks) {
        const id = link.href.slice(1);
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= offset && rect.bottom > offset) {
            current = link.href;
            break;
          }
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const handleNavClick = (href: string) => {
    setActiveSection(href);
    setMenuOpen(false);
  };

  return (
    <>
      <nav className={`navbar${scrolled ? " navbar-scrolled" : ""}`}>
        <a href="#" className="logo" aria-label="Sona Pandi R - Portfolio Home">
          <svg
            className="logo-s-badge"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 64 64"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="navLogoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#8b35e8" />
                <stop offset="50%" stopColor="#a855f7" />
                <stop offset="100%" stopColor="#d8b4fe" />
              </linearGradient>
            </defs>
            <rect
              x="2"
              y="2"
              width="60"
              height="60"
              rx="15"
              fill="#08050d"
              stroke="url(#navLogoGrad)"
              strokeWidth="3.5"
            />
            <text
              x="50%"
              y="54%"
              dominantBaseline="middle"
              textAnchor="middle"
              fontFamily="Arial, sans-serif"
              fontWeight="800"
              fontSize="38"
              fill="url(#navLogoGrad)"
            >
              S
            </text>
          </svg>
          <span className="logo-text">Sona Pandi R</span>
        </a>

        {/* Desktop nav */}
        <ul className="nav-links">
          {navLinks.map((link, idx) => (
            <li
              key={link.href}
              style={{ "--nav-idx": idx } as React.CSSProperties}
            >
              <a
                href={link.href}
                className={activeSection === link.href ? "active" : ""}
                onClick={() => setActiveSection(link.href)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Hamburger Button */}
        <button
          className={`nav-hamburger${menuOpen ? " open" : ""}`}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Animated Scroll Progress Indicator with Leading Sparkle */}
        <div
          className="nav-scroll-progress"
          style={{ width: `${scrollProgress}%` }}
          aria-hidden="true"
        >
          {scrollProgress > 0.5 && (
            <span className="nav-progress-sparkle">
              <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="nav-sparkle-svg">
                <path
                  d="M8 0L9.8 6.2L16 8L9.8 9.8L8 16L6.2 9.8L0 8L6.2 6.2L8 0Z"
                  fill="#ffffff"
                />
              </svg>
            </span>
          )}
        </div>
      </nav>

      {/* Mobile Drawer — rendered at body level via Portal */}
      {menuOpen && createPortal(
        <div
          className="nav-mobile-backdrop"
          onClick={() => setMenuOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div
            className="nav-mobile-drawer"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="nav-mobile-drawer-header">
              <span className="nav-mobile-brand">Sona Pandi R</span>
              <button
                className="nav-mobile-close"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
              >
                ✕
              </button>
            </div>
            <ul className="nav-mobile-menu">
              {navLinks.map((link, idx) => (
                <li
                  key={link.href}
                  style={{ "--nav-idx": idx } as React.CSSProperties}
                >
                  <a
                    href={link.href}
                    className={activeSection === link.href ? "active" : ""}
                    onClick={() => handleNavClick(link.href)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}

export default Navbar;