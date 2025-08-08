import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const NavBar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const navigate = useNavigate();

  const sections = [
    "hero",
    "about",
    "education",
    "experience",
    "project",
    "contact",
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target.id === "hero") {
              setActiveSection("");
            } else {
              setActiveSection(entry.target.id);
            }
          }
        });
      },
      {
        rootMargin: "-50% 0px -50% 0px",
        threshold: 0.1,
      }
    );

    sections.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const onClickToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  const handleLogoClick = () => {
    if (window.location.pathname === "/") {
      // Already on home page, just scroll
      const heroSection = document.getElementById("hero");
      if (heroSection) {
        heroSection.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      // Navigate to home page and then scroll to hero after render
      navigate("/", { state: { scrollToHero: true } });
    }
  };

  // Check if we navigated with scrollToHero flag
  useEffect(() => {
    if (window.history.state?.usr?.scrollToHero) {
      setTimeout(() => {
        const heroSection = document.getElementById("hero");
        if (heroSection) {
          heroSection.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    }
  }, []);

  return (
    <nav className="fixed top-4 left-1/2 transform -translate-x-1/2 w-[95%] max-w-5xl bg-gradient-to-r from-black via-purple-700 to-black bg-[length:200%_200%] text-white rounded-full px-5 py-3 flex items-center justify-between z-[9999] animate-[gradientSlide_6s_ease_infinite] shadow-[0_4px_24px_0_rgba(255,255,255,0.25)] bg-opacity-100">
      {/* Logo */}
      <div className="relative flex-shrink-0 w-fit leading-none">
        <span
          onClick={handleLogoClick}
          className="relative inline-block cursor-pointer"
        >
          <span className="text-[6vw] sm:text-2xl md:text-3xl font-extrabold text-white tracking-widest opacity-50 whitespace-nowrap">
            PORTFOLIO
          </span>
          <span
            className="absolute top-[20%] left-[18%] text-white text-[5.5vw] sm:text-2xl md:text-4xl font-semibold italic"
            style={{ fontFamily: "'Great Vibes', cursive" }}
          >
            Vijay
          </span>
        </span>
      </div>

      {/* Center Nav Links (Desktop) */}
      <ul className="hidden md:flex items-center space-x-8 text-sm tracking-wide font-bold">
        {["about", "education", "experience", "projects"].map((section) => (
          <li key={section}>
            <a
              href={`#${section}`}
              onClick={() => handleLinkClick(section)}
              className={`${
                activeSection === section
                  ? "text-blue-400 hover:text-purple-400"
                  : "text-white hover:text-blue-300"
              } font-extrabold transition-colors duration-200`}
            >
              {section.toUpperCase()}
            </a>
          </li>
        ))}
      </ul>

      {/* Contact + Mobile Toggle */}
      <div className="flex items-center space-x-4">
        <a
          href="#contact"
          onClick={() => handleLinkClick("contact")}
          className={`${
            activeSection === "contact"
              ? "text-blue-400 hover:text-purple-400"
              : "text-white hover:text-blue-300"
          } font-bold text-sm transition`}
        >
          CONTACT
        </a>
        <button
          className={`md:hidden p-2 text-white transition-transform duration-300 ${
            isMobileMenuOpen ? "rotate-90" : "rotate-0"
          }`}
          onClick={onClickToggle}
          aria-label="Toggle mobile menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`absolute top-full left-0 w-full rounded-b-3xl bg-black bg-opacity-90 overflow-hidden md:hidden transition-all duration-300 ease-in-out origin-top z-[9999] ${
          isMobileMenuOpen
            ? "max-h-96 opacity-100 scale-100 py-6 px-4"
            : "max-h-0 opacity-0 scale-95 py-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col items-center space-y-4 text-sm font-medium">
          <a
            href="#about"
            onClick={handleLinkClick}
            className={`${
              activeSection === "about"
                ? "text-blue-400 hover:text-purple-400"
                : "text-white hover:text-blue-300"
            } font-extrabold transition-colors duration-200`}
          >
            ABOUT
          </a>
          <a
            href="#education"
            onClick={handleLinkClick}
            className={`${
              activeSection === "education"
                ? "text-blue-400 hover:text-purple-400"
                : "text-white hover:text-blue-300"
            } font-extrabold transition-colors duration-200`}
          >
            EDUCATION
          </a>
          <a
            href="#experience"
            onClick={handleLinkClick}
            className={`${
              activeSection === "experience"
                ? "text-blue-400 hover:text-purple-400"
                : "text-white hover:text-blue-300"
            } font-extrabold transition-colors duration-200`}
          >
            EXPERIENCE
          </a>
          <a
            href="#projects"
            onClick={handleLinkClick}
            className={`${
              activeSection === "projects"
                ? "text-blue-400 hover:text-purple-400"
                : "text-white hover:text-blue-300"
            } font-extrabold transition-colors duration-200`}
          >
            PROJECT
          </a>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
