import { useState, useEffect, useRef } from "react";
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
  const [isScrolling, setIsScrolling] = useState(false);
  const [facingRight, setFacingRight] = useState(true);
  const prevScrollYRef = useRef(0);
  const scrollTimeoutRef = useRef<number | null>(null);

  // Close menu on resize (to desktop)
  useEffect(() => {
    const close = () => {
      if (window.innerWidth > 1120) setMenuOpen(false);
    };
    window.addEventListener("resize", close);
    return () => window.removeEventListener("resize", close);
  }, []);

  // Track scroll state, progress bar, runner direction, and active section
  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);

      if (y !== prevScrollYRef.current) {
        setFacingRight(y > prevScrollYRef.current);
        prevScrollYRef.current = y;
        setIsScrolling(true);
        if (scrollTimeoutRef.current) window.clearTimeout(scrollTimeoutRef.current);
        scrollTimeoutRef.current = window.setTimeout(() => {
          setIsScrolling(false);
        }, 260);
      }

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
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (scrollTimeoutRef.current) window.clearTimeout(scrollTimeoutRef.current);
    };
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
          <img
            src="/Logo_for_letter__S_-removebg-preview.png"
            alt="Sona Logo"
            className="logo-img"
          />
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

        {/* Animated Scroll Progress Indicator */}
        <div
          className="nav-scroll-progress"
          style={{ width: `${scrollProgress}%` }}
          aria-hidden="true"
        />

        {/* Mini Cartoon Girl Running at the Highlight Tip */}
        {scrollProgress > 0.5 && (
          <div
            className={`nav-runner${isScrolling ? " running" : " idle"}${facingRight ? " facing-right" : " facing-left"}`}
            style={{ left: `clamp(16px, ${scrollProgress}%, calc(100% - 16px))` }}
            aria-hidden="true"
          >
            <svg className="nav-runner-svg" viewBox="0 0 40 44" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Dust sparks when sprinting */}
              {isScrolling && (
                <g className="nav-runner-dust">
                  <circle cx="7" cy="39" r="2" fill="#38bdf8" className="nav-dust-1" />
                  <circle cx="3" cy="40" r="1.4" fill="#c084fc" className="nav-dust-2" />
                </g>
              )}
              {/* Ponytail */}
              <path
                d="M 14 13 C 7 8 4 15 3 20 C 7 21 11 18 14 15 Z"
                fill="#1e1b2e"
                className="nav-runner-ponytail"
              />
              {/* Left Leg */}
              <g className="nav-runner-leg-l">
                <rect x="16" y="27" width="3.5" height="9" rx="1.7" fill="#334155" />
                <rect x="15" y="35" width="6" height="3.2" rx="1.5" fill="#ffffff" stroke="#38bdf8" strokeWidth="0.9" />
              </g>
              {/* Right Leg */}
              <g className="nav-runner-leg-r">
                <rect x="20.5" y="27" width="3.5" height="9" rx="1.7" fill="#1e293b" />
                <rect x="19.5" y="35" width="6" height="3.2" rx="1.5" fill="#ffffff" stroke="#c084fc" strokeWidth="0.9" />
              </g>
              {/* Hoodie Torso */}
              <path d="M 14 18 C 14 16 26 16 26 18 L 27 28 C 27 29.5 25.5 30 24 30 L 16 30 C 14.5 30 13 29.5 13 28 Z" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.2" />
              {/* Swinging Arm */}
              <path d="M 24 20 L 29 25" stroke="#fed7aa" strokeWidth="2.4" strokeLinecap="round" className="nav-runner-arm" />
              {/* Head */}
              <circle cx="20" cy="12" r="6.5" fill="#fed7aa" />
              {/* Hair Bangs */}
              <path d="M 13.5 11.5 C 13.5 6 26.5 6 26.5 11.5 C 25 9 23 10 20 9.5 C 17 10 15 9 13.5 11.5 Z" fill="#1e1b2e" />
              {/* Headphones */}
              <path d="M 13.5 10.5 A 6.5 6 0 0 1 26.5 10.5" stroke="#38bdf8" strokeWidth="1.4" fill="none" />
              <rect x="12" y="10" width="2.6" height="5" rx="1.2" fill="#38bdf8" />
              <rect x="25.4" y="10" width="2.6" height="5" rx="1.2" fill="#38bdf8" />
              {/* Eye */}
              <circle cx="22.5" cy="12.5" r="1.1" fill="#0f172a" />
            </svg>
          </div>
        )}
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