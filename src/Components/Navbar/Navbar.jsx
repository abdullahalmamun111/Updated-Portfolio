import { useEffect, useState } from "react";
// import logo from "../../assets/logo2.jpg";
import logo from "../../assets/myLogo.png";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    // IntersectionObserver to detect active section
    const sections = document.querySelectorAll("section");
    const options = {
      root: null,
      threshold: 0.3,
      rootMargin: "-100px 0px -100px 0px",
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.target.id) {
          setActiveSection(entry.target.id);
        }
      });
    }, options);

    sections.forEach((section) => observer.observe(section));

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (observer) observer.disconnect();
    };
  }, []);

  // close mobile menu on resize (when switching to desktop)
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "project", label: "Project" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <div
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "backdrop-blur-md shadow" : ""
      }`}
    >
      {/* Inner container constrained to max-w-7xl with px-5 on sides */}
      <div className="max-w-7xl w-full mx-auto px-5">
        <div className="flex items-center justify-between py-3">
          {/* Logo */}
          <div className="flex items-center gap-2 text-2xl font-bold text-black">
            <img className="w-10 rounded-sm" src={logo} alt="Logo" />
            <span className="uppercase">Abdullah</span>
          </div>

          {/* Navigation Menu (Desktop) */}
          <div className="hidden gap-6 text-black rounded-full md:flex">
            {navItems.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={`relative hover:text-green-400 transition ${
                  activeSection === section.id
                    ? "text-green-400 font-bold active-link"
                    : ""
                }`}
              >
                {section.label}
              </a>
            ))}
          </div>

          {/* Hire Me Button (Desktop) */}
          <div className="hidden md:block">
            <a
              href="https://drive.google.com/file/d/10nqz0pVkVvNFMYTl2bGG_AGLJ31R5xFQ/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="flex items-center gap-2 px-5 py-2 text-green-500 transition duration-200 border border-green-500 rounded-md">
                Hire Me
              </button>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen((s) => !s)}
              aria-expanded={isMobileMenuOpen}
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              className="p-2 text-black rounded focus:outline-none"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 5.25h16.5m-16.5 6.75h16.5m-16.5 6.75h16.5"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu - positioned to match inner container width (centered) */}
      <div
        className="md:hidden"
        // keep menu visually aligned with inner container by wrapping content in same container
      >
        <div
          className={`max-w-7xl w-full mx-auto px-5 transition-all duration-300 ease-in-out overflow-hidden ${
            isMobileMenuOpen ? "py-4 max-h-[100vh]" : "max-h-0"
          }`}
          style={{ WebkitOverflowScrolling: "touch" }}
        >
          <nav className="text-center text-black">
            {navItems.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block py-2 hover:text-green-400 transition ${
                  activeSection === section.id
                    ? "text-green-400 font-bold active-link"
                    : ""
                }`}
              >
                {section.label}
              </a>
            ))}

            {/* Mobile Hire Me button */}
            <div className="mt-3">
              <a
                href="https://drive.google.com/file/d/10nqz0pVkVvNFMYTl2bGG_AGLJ31R5xFQ/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
              >
                <button className="w-full flex justify-center items-center gap-2 px-5 py-2 text-green-500 transition duration-200 border border-green-500 rounded-md">
                  Hire Me
                </button>
              </a>
            </div>
          </nav>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
