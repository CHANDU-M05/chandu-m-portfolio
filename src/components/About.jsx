import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Terminal } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const highlightMetrics = [
  {
    value: '2',
    label: 'AI/Backend Internships',
    detail: 'Deep Agent Labs · FlyRank AI',
  },
  {
    value: personalInfo.cgpa,
    label: 'B.E. CSE CGPA',
    detail: `${personalInfo.shortEducation} ’${personalInfo.graduationYear.slice(-2)}`,
  },
  {
    value: '273+',
    label: 'Automated Tests',
    detail: 'Control Tower & KisanMitra',
  },
];

const coreStack = ['Python', 'FastAPI', 'React', 'PostgreSQL', 'pgvector', 'Docker'];

const About = () => {
  return (
    <section
      id="about"
      className="bg-bgPrimary text-textPrimary py-28 px-6 md:px-12 w-full relative overflow-hidden border-t border-borderSubtle transition-colors duration-500"
    >
      {/* Subtle Architectural Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(var(--accent-rgb),0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(var(--accent-rgb),0.03)_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none z-0" />

      {/* Ambient Glows */}
      <div className="absolute top-40 left-10 w-72 h-72 bg-primary rounded-full mix-blend-screen filter blur-[140px] opacity-15 pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-secondary rounded-full mix-blend-screen filter blur-[140px] opacity-15 pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Label + Live Availability Pill */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6" data-aos="fade-up">
          <div className="text-[#FF4D6A] font-mono text-xs uppercase tracking-[0.2em]">
            01 · ABOUT
          </div>
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-bgSurface/80 border border-borderSubtle text-xs font-mono text-textSecondary">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            <span>{personalInfo.availability}</span>
          </div>
        </div>

        {/* Section Heading */}
        <h2
          className="text-4xl md:text-5xl lg:text-6xl font-black text-textPrimary tracking-tighter mb-14 leading-[1.05] transition-colors duration-500 max-w-3xl"
          data-aos="fade-up"
          data-aos-delay="50"
        >
          Engineer. Builder. Problem-solver.
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-[1.55fr_1fr] gap-8 lg:gap-12 items-start">
          {/* Left Column: Narrative + Bento Highlights + Core Stack */}
          <div className="space-y-8" data-aos="fade-right" data-aos-delay="100">
            <div className="glass-card rounded-3xl p-7 sm:p-9 space-y-5 text-textSecondary text-base md:text-lg leading-relaxed">
              {personalInfo.aboutParagraphs.map((para, idx) => (
                <p key={idx} className={idx === 0 ? 'text-textPrimary font-medium' : ''}>
                  {para}
                </p>
              ))}
            </div>

            {/* Bento Metric Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {highlightMetrics.map((item) => (
                <div
                  key={item.label}
                  className="glass-card rounded-2xl p-5 flex flex-col justify-between border border-borderSubtle"
                >
                  <span className="text-3xl font-black tracking-tight text-[#FF4D6A]">
                    {item.value}
                  </span>
                  <div className="mt-3">
                    <p className="text-xs font-bold uppercase tracking-wider text-textPrimary">
                      {item.label}
                    </p>
                    <p className="text-xs text-textSecondary/75 mt-1 font-mono">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Core Stack Dock */}
            <div className="glass-card rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-textSecondary/80 mr-1">
                  <Terminal size={13} className="text-[#FF4D6A]" aria-hidden="true" />
                  Core:
                </span>
                {coreStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full text-xs font-semibold bg-bgPrimary border border-borderSubtle text-textSecondary"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-4 opacity-80">
                <img
                  src="/assets/react.png"
                  alt="React"
                  className="h-6 w-auto object-contain filter grayscale contrast-200 hover:grayscale-0 transition-all duration-300"
                />
                <img
                  src="/assets/node.png"
                  alt="Node.js"
                  className="h-6 w-auto object-contain filter grayscale contrast-200 hover:grayscale-0 transition-all duration-300"
                />
                <img
                  src="/assets/mongodb.png"
                  alt="MongoDB"
                  className="h-6 w-auto object-contain filter grayscale contrast-200 hover:grayscale-0 transition-all duration-300"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Sticky Identity & System Card */}
          <aside
            data-aos="fade-left"
            data-aos-delay="150"
            className="glass-card rounded-3xl p-7 sm:p-8 lg:sticky lg:top-28 shadow-2xl transition-colors duration-500"
          >
            {/* Monogram + Identity Header */}
            <div className="flex items-center gap-4 pb-6 mb-6 border-b border-borderSubtle">
              <div className="relative w-16 h-16 shrink-0 group">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-primary to-primary/20 p-[2px]">
                  <div className="w-full h-full rounded-[14px] bg-bgPrimary flex items-center justify-center">
                    <span className="text-xl font-black tracking-tighter text-textPrimary group-hover:text-[#FF4D6A] transition-colors select-none">
                      CM
                    </span>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-black text-textPrimary tracking-tight">
                  {personalInfo.name}
                </h3>
                <p className="text-xs font-mono text-[#FF4D6A] font-semibold mt-0.5">
                  {personalInfo.role}
                </p>
                <p className="text-xs text-textSecondary/80 flex items-center gap-1 mt-1">
                  <MapPin size={12} aria-hidden="true" />
                  {personalInfo.location}
                </p>
              </div>
            </div>

            {/* System Parameters */}
            <div className="space-y-3.5 font-mono text-xs mb-6">
              <div className="flex justify-between items-center gap-3 border-b border-borderSubtle pb-3">
                <span className="text-textSecondary/70 uppercase tracking-widest">DEGREE</span>
                <span className="text-textPrimary font-semibold text-right">B.E. CSE (VTU)</span>
              </div>
              <div className="flex justify-between items-center gap-3 border-b border-borderSubtle pb-3">
                <span className="text-textSecondary/70 uppercase tracking-widest">INSTITUTE</span>
                <span className="text-textPrimary font-semibold text-right">
                  {personalInfo.shortEducation} &apos;{personalInfo.graduationYear.slice(-2)}
                </span>
              </div>
              <div className="flex justify-between items-center gap-3 border-b border-borderSubtle pb-3">
                <span className="text-textSecondary/70 uppercase tracking-widest">CGPA</span>
                <span className="text-textPrimary font-semibold text-right">
                  {personalInfo.cgpa} / 10.0
                </span>
              </div>
              <div className="flex justify-between items-center gap-3">
                <span className="text-textSecondary/70 uppercase tracking-widest">GRADUATION</span>
                <span className="text-textPrimary font-semibold text-right">
                  {personalInfo.studyPeriod}
                </span>
              </div>
            </div>

            {/* Quick Profile Links */}
            <div className="grid grid-cols-3 gap-2 pt-4 border-t border-borderSubtle">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-bgPrimary border border-borderSubtle text-xs font-semibold text-textSecondary hover:text-white hover:border-primary/50 transition-colors"
              >
                <Github size={14} aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-bgPrimary border border-borderSubtle text-xs font-semibold text-textSecondary hover:text-white hover:border-primary/50 transition-colors"
              >
                <Linkedin size={14} aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-bgPrimary border border-borderSubtle text-xs font-semibold text-textSecondary hover:text-white hover:border-primary/50 transition-colors"
              >
                <Mail size={14} aria-hidden="true" />
                <span>Email</span>
              </a>
            </div>

            <a
              href="#contact"
              className="mt-4 w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-primary hover:bg-primaryHover text-white text-xs font-bold uppercase tracking-widest transition-all shadow-[0_0_20px_rgba(217,4,41,0.25)]"
            >
              <span>Get In Touch</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default About;
