import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'engineering', label: 'Case Studies' },
  { id: 'experience', label: 'Experience' },
  { id: 'certifications', label: 'Certs' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'refer', label: 'Refer' },
  { id: 'play', label: 'Play' },
  { id: 'contact', label: 'Contact' },
];

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const updateActiveSection = () => {
      const scrollMarker = window.scrollY + 140;
      let current = 'home';

      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollMarker) {
          current = item.id;
        }
      }

      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    return () => window.removeEventListener('scroll', updateActiveSection);
  }, []);

  return (
    <header className="fixed top-0 left-0 w-full z-50 px-4 sm:px-6 pt-4 pointer-events-none">
      <nav
        aria-label="Primary navigation"
        className={`pointer-events-auto max-w-7xl mx-auto rounded-full transition-all duration-500 ${
          isScrolled || isMobileMenuOpen
            ? 'bg-[#0A0A0A]/85 backdrop-blur-xl border border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.75),0_0_30px_rgba(217,4,41,0.12)] px-4 sm:px-5 py-2'
            : 'bg-[#0A0A0A]/45 backdrop-blur-md border border-white/[0.08] px-4 sm:px-6 py-2.5'
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          {/* Brand Monogram + Name */}
          <a
            href="#home"
            className="flex items-center gap-2.5 shrink-0 group rounded-full pr-2"
          >
            <span className="w-8 h-8 rounded-full bg-primary/15 border border-primary/45 text-[#FF4D6A] font-black text-xs flex items-center justify-center tracking-tighter group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-[0_0_12px_rgba(217,4,41,0.25)]">
              CM
            </span>
            <span className="text-sm sm:text-base font-black tracking-tight text-white">
              CHANDU <span className="text-[#FF4D6A]">M</span>
            </span>
          </a>

          {/* Desktop Floating Pill Links */}
          <div className="hidden lg:flex items-center gap-0.5 bg-white/[0.03] border border-white/[0.06] rounded-full p-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setActiveSection(item.id)}
                  className={`relative px-2.5 xl:px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-colors duration-300 whitespace-nowrap ${
                    isActive ? 'text-white' : 'text-textSecondary/80 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-primary/25 border border-primary/50 shadow-[0_0_16px_rgba(217,4,41,0.3)]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </div>

          {/* Right CTA - Desktop */}
          <div className="hidden lg:flex items-center shrink-0">
            <a
              href="#contact"
              className="group inline-flex items-center gap-1.5 bg-primary hover:bg-primaryHover text-white px-4 py-2 rounded-full font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-[0_0_20px_rgba(217,4,41,0.35)] hover:shadow-[0_0_28px_rgba(217,4,41,0.55)] hover:scale-[1.03] active:scale-95"
            >
              <span>Hire Me</span>
              <ArrowUpRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>

          {/* Mobile / Tablet Toggle */}
          <div className="lg:hidden flex items-center">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-white rounded-full bg-white/[0.05] border border-white/10 hover:border-primary/50 transition-colors"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label="Toggle navigation drawer menu"
            >
              {isMobileMenuOpen ? (
                <X size={20} aria-hidden="true" />
              ) : (
                <Menu size={20} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile / Tablet Floating Glass Drawer */}
      <div
        id="mobile-nav-drawer"
        className={`lg:hidden pointer-events-auto max-w-7xl mx-auto mt-3 rounded-3xl transition-all duration-300 ease-out overflow-y-auto ${
          isMobileMenuOpen
            ? 'max-h-[calc(100vh-6rem)] p-5 opacity-100 bg-[#0A0A0A]/95 backdrop-blur-2xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.85)]'
            : 'max-h-0 p-0 opacity-0 pointer-events-none overflow-hidden border-0'
        }`}
      >
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => {
                  setActiveSection(item.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`px-4 py-3 rounded-2xl text-sm font-bold transition-all border ${
                  isActive
                    ? 'bg-primary/20 border-primary/50 text-white'
                    : 'bg-white/[0.03] border-white/[0.06] text-textSecondary hover:text-white hover:border-white/20'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        <a
          href="#contact"
          onClick={() => setIsMobileMenuOpen(false)}
          className="mt-4 flex items-center justify-center gap-2 bg-primary hover:bg-primaryHover text-white px-6 py-3.5 rounded-full font-bold text-xs uppercase tracking-widest transition-all duration-300 w-full shadow-[0_0_24px_rgba(217,4,41,0.35)]"
        >
          <span>Hire Me</span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>
    </header>
  );
};

export default Navbar;
