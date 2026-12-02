import { useEffect } from 'react';
import { ArrowRight, FileText, Github, Linkedin, Mail } from 'lucide-react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import ContrastButton from './ContrastButton';
import { personalInfo } from '../data/portfolioData';

const Hero = () => {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out',
      disable: prefersReducedMotion,
    });
  }, []);

  const handleScrollClick = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative w-full h-screen overflow-hidden bg-bgPrimary">
 
      {/* Vibrant Red/Black Mesh Background */}
      <div className="absolute inset-0 z-0 bg-bgPrimary overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary mix-blend-screen filter blur-[150px] opacity-60 animate-blob" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-[#ff0000] mix-blend-screen filter blur-[180px] opacity-50 animate-blob animation-delay-2000" />
        <div className="absolute top-[40%] left-[30%] w-[40%] h-[40%] bg-[#8B0000] mix-blend-screen filter blur-[150px] opacity-40 animate-blob animation-delay-4000" />
        <div
          className="absolute inset-0 opacity-10 mix-blend-overlay pointer-events-none"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          }}
        />
      </div>      
      
      {/* Animated Glowing Blobs */}
      <div className="absolute top-1/4 -right-10 md:right-1/4 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-primary rounded-full blur-[100px] md:blur-[150px] opacity-20 animate-blob pointer-events-none" />
      <div className="absolute -bottom-20 left-10 w-[300px] h-[300px] bg-secondary rounded-full blur-[120px] opacity-20 animate-blob animation-delay-2000 pointer-events-none" />

      {/* Ambient Radial Vignette Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-transparent z-10 pointer-events-none" />

      {/* Hero Content */}
      <div className="absolute inset-0 z-20 px-6 md:px-12 max-w-7xl mx-auto flex flex-col justify-center items-start text-left w-full h-full pt-28 md:pt-[10%]">
        <div className="flex flex-col items-start text-left max-w-2xl w-full">
          <div
            data-aos="fade-up"
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#0A0A0A]/80 border border-white/15 text-xs font-mono text-textSecondary mb-5"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            <span>{personalInfo.availability}</span>
          </div>

          <h1
            data-aos="fade-up"
            data-aos-delay="50"
            className="text-white text-4xl sm:text-5xl md:text-6xl font-black mb-3 tracking-tight leading-[1.05]"
          >
            {personalInfo.name}
          </h1>
          <p
            data-aos="fade-up"
            data-aos-delay="100"
            className="text-[#FF4D6A] text-sm sm:text-base md:text-lg font-mono font-bold tracking-wide mb-5"
          >
            {personalInfo.role}
          </p>
          <p
            data-aos="fade-up"
            data-aos-delay="200"
            className="text-[#E2E8F0]/85 text-sm md:text-base lg:text-lg font-medium mb-8 max-w-xl leading-relaxed drop-shadow-sm"
          >
            {personalInfo.heroSubtext}
          </p>

          {/* Action CTAs */}
          <div
            data-aos="fade-up"
            data-aos-delay="350"
            className="flex flex-wrap items-center gap-3 w-full"
          >
            <ContrastButton
              href="#projects"
              theme="dark"
              icon={<ArrowRight size={14} />}
            >
              View Projects
            </ContrastButton>
            <ContrastButton
              href="#contact"
              theme="dark"
              icon={<Mail size={14} />}
            >
              Contact Me
            </ContrastButton>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-black/40 border border-white/20 text-white text-xs font-bold uppercase tracking-wider hover:border-[#FF4D6A] transition-colors"
            >
              <Github size={14} aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-black/40 border border-white/20 text-white text-xs font-bold uppercase tracking-wider hover:border-[#FF4D6A] transition-colors"
            >
              <Linkedin size={14} aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
            <a
              href={personalInfo.resumeUrl || '#resume'}
              target={personalInfo.resumeUrl ? '_blank' : undefined}
              rel={personalInfo.resumeUrl ? 'noopener noreferrer' : undefined}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-black/40 border border-white/20 text-white text-xs font-bold uppercase tracking-wider hover:border-[#FF4D6A] transition-colors"
            >
              <FileText size={14} aria-hidden="true" />
              <span>Resume</span>
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <button
        type="button"
        onClick={handleScrollClick}
        aria-label="Scroll to About section"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 animate-bounce cursor-pointer bg-transparent border-0"
      >
        <span className="text-[#a3a3a3]/80 font-mono text-[9px] md:text-[10px] tracking-widest uppercase select-none">
          scroll
        </span>
        <svg className="w-4 h-4 text-[#a3a3a3]/80" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7-7-7m14-6l-7 7-7-7" />
        </svg>
      </button>
    </section>
  );
};

export default Hero;
