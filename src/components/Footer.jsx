import { personalInfo } from '../data/portfolioData';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-bgPrimary text-textSecondary pt-24 pb-8 px-6 md:px-12 rounded-t-[3rem] -mt-12 relative z-20 border-t border-borderSubtle transition-colors duration-500">
      {/* Top section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 w-full font-medium">
        <div className="flex flex-col gap-1">
          <p>{personalInfo.role}</p>
          <p>Python, FastAPI, React, PostgreSQL</p>
        </div>
        <div className="flex flex-col gap-1 md:items-center">
          <p>{personalInfo.availability}</p>
          <a
            href="#projects"
            className="underline hover:text-textPrimary transition-colors duration-300 mt-1 underline-offset-4 decoration-1"
          >
            View Work
          </a>
        </div>
        <div className="flex flex-col gap-1 md:items-end">
          <p>{personalInfo.location}</p>
          <p>{currentYear}</p>
        </div>
      </div>

      {/* Middle section: Big brand name */}
      <div className="w-full flex justify-center items-center py-20 md:py-24 overflow-hidden">
        <h2 className="text-[18vw] md:text-[16vw] leading-none font-sans font-bold tracking-tighter lowercase select-none text-textPrimary w-full text-center transition-colors duration-500">
          CHANDU
        </h2>
      </div>

      {/* Bottom section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 w-full items-end font-medium">
        <div className="flex flex-col gap-6">
          <a
            href="#contact"
            className="underline hover:text-textPrimary transition-colors duration-300 underline-offset-4 decoration-1 font-bold"
          >
            Contact
          </a>
          <p className="text-textSecondary/70 font-mono text-[9px] md:text-[10px] transition-colors duration-500">
            © {currentYear} {personalInfo.name} · Built with React
          </p>
        </div>
        <div className="flex flex-col gap-1 md:items-center">
          <a
            href={`mailto:${personalInfo.email}`}
            className="underline hover:text-textPrimary transition-colors duration-300 underline-offset-4 decoration-1 lowercase"
          >
            {personalInfo.email}
          </a>
        </div>
        <div className="flex flex-col gap-2 md:items-end">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-textPrimary transition-colors duration-300 underline-offset-4 decoration-1"
          >
            GitHub
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-textPrimary transition-colors duration-300 underline-offset-4 decoration-1"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
