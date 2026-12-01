import { personalInfo } from '../data/portfolioData';

const About = () => {
  return (
    <section
      id="about"
      className="bg-bgPrimary text-textPrimary py-28 px-6 md:px-12 w-full relative overflow-hidden border-t border-borderSubtle transition-colors duration-500"
    >
      {/* Decorative Grid Lines Overlay for Developer Aesthetic */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(var(--accent-rgb),0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(var(--accent-rgb),0.03)_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none z-0" />

      {/* Decorative subtle ambient primary glow */}
      <div className="absolute top-40 left-10 w-72 h-72 bg-primary rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-pulse-slow" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-primary rounded-full mix-blend-multiply filter blur-[128px] opacity-10 animate-pulse-slow" style={{ animationDelay: '2s' }} />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Label */}
        <div className="text-[#FF4D6A] font-mono text-xs uppercase tracking-[0.2em] mb-4" data-aos="fade-up">
          01 · ABOUT
        </div>
        
        {/* Section Heading */}
        <h2 
          className="text-4xl md:text-5xl lg:text-7xl font-black text-textPrimary tracking-tighter mb-16 leading-[1.05] transition-colors duration-500"
         
          data-aos="fade-up"
          data-aos-delay="50"
        >
          The System Architect.
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-12 lg:gap-20 items-start">
          {/* Narrative / Text Info */}
          <div
            data-aos="fade-right"
            data-aos-delay="100"
            className="text-textSecondary text-base md:text-lg leading-relaxed space-y-6 transition-colors duration-500"
          >
            {personalInfo.aboutParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}

            {/* Hovering Technology logos */}
            <div className="pt-8 flex flex-wrap gap-8 items-center opacity-85">
              <img
                src="/assets/react.png"
                alt="React"
                className="h-10 w-auto object-contain filter grayscale contrast-200 hover:grayscale-0 hover:scale-110 hover:drop-shadow-[0_0_15px_var(--accent-glow-strong)] transition-all duration-300 cursor-pointer"
              />
              <img
                src="/assets/node.png"
                alt="Node.js"
                className="h-10 w-auto object-contain filter grayscale contrast-200 hover:grayscale-0 hover:scale-110 hover:drop-shadow-[0_0_15px_var(--accent-glow-strong)] transition-all duration-300 cursor-pointer"
              />
              <img
                src="/assets/mongodb.png"
                alt="MongoDB"
                className="h-10 w-auto object-contain filter grayscale contrast-200 hover:grayscale-0 hover:scale-110 hover:drop-shadow-[0_0_15px_var(--accent-glow-strong)] transition-all duration-300 cursor-pointer"
              />
            </div>
          </div>

          {/* Quick Glance Identity Card */}
          <div
            data-aos="fade-left"
            data-aos-delay="200"
            className="glass-card rounded-3xl p-8 sticky top-28 shadow-2xl transition-colors duration-500"
          >
            {/* Initials Monogram (replaces Dicebear placeholder until local profile.webp is added) */}
            <div className="relative w-40 h-40 mx-auto mb-8 group">
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary to-transparent p-[3px]">
                <div className="w-full h-full rounded-full overflow-hidden bg-bgPrimary border-2 border-bgPrimary flex items-center justify-center transition-colors duration-500">
                  <span className="text-4xl font-black tracking-tighter text-textPrimary group-hover:text-primary transition-colors duration-300 select-none">
                    CM
                  </span>
                </div>
              </div>
            </div>

            <h3 
              className="text-2xl md:text-3xl font-bold text-textPrimary mb-6 leading-tight transition-colors duration-500"
             
            >
              System Parameters
            </h3>

            <div className="space-y-4 font-mono text-xs">
              <div className="flex justify-between items-center border-b border-borderSubtle pb-3 transition-colors duration-500">
                <span className="text-textSecondary/70 uppercase tracking-widest transition-colors duration-500">ROLE</span>
                <span className="text-textPrimary font-semibold text-right transition-colors duration-500">{personalInfo.role}</span>
              </div>
              <div className="flex justify-between items-center border-b border-borderSubtle pb-3 transition-colors duration-500">
                <span className="text-textSecondary/70 uppercase tracking-widest transition-colors duration-500">LOCATION</span>
                <span className="text-textPrimary font-semibold text-right transition-colors duration-500">{personalInfo.location}</span>
              </div>
              <div className="flex justify-between items-center border-b border-borderSubtle pb-3 transition-colors duration-500">
                <span className="text-textSecondary/70 uppercase tracking-widest transition-colors duration-500">BATCH</span>
                <span className="text-textPrimary font-semibold text-right transition-colors duration-500">Atria Inst. of Tech. &apos;{personalInfo.graduationYear.slice(-2)}</span>
              </div>
              <div className="flex justify-between items-center border-b border-borderSubtle pb-3 transition-colors duration-500">
                <span className="text-textSecondary/70 uppercase tracking-widest transition-colors duration-500">CGPA</span>
                <span className="text-textPrimary font-semibold text-right transition-colors duration-500">{personalInfo.cgpa} / 10.0</span>
              </div>
              <div className="flex justify-between items-center pb-1">
                <span className="text-textSecondary/70 uppercase tracking-widest transition-colors duration-500">STATUS</span>
                <span className="text-textPrimary font-semibold text-right flex items-center gap-2 transition-colors duration-500">
                  <span className="w-2.5 h-2.5 rounded-full bg-primary animate-ping inline-block absolute" />
                  <span className="w-2.5 h-2.5 rounded-full bg-primary inline-block" />
                  {personalInfo.availability}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
