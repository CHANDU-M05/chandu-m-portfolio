import { ArrowUpRight, Cpu, Database, GitBranch, Github, Linkedin, Mail, MapPin, Workflow } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const focusAreas = [
  {
    icon: Cpu,
    title: 'AI & Multi-Agent Pipelines',
    desc: 'LangGraph orchestration, pgvector retrieval, and runtime policy/intent controls.',
  },
  {
    icon: Database,
    title: 'Backend & Data Layers',
    desc: 'FastAPI and Node.js services backed by PostgreSQL, MySQL, and MongoDB.',
  },
  {
    icon: Workflow,
    title: 'Workflow Automation',
    desc: 'n8n, Google Workspace, and Telegram integrations that remove manual ops.',
  },
  {
    icon: GitBranch,
    title: 'Testing & Diagnostics',
    desc: 'Automated test suites, root-cause debugging, and clear technical docs.',
  },
];

const About = () => {
  return (
    <section
      id="about"
      className="bg-bgPrimary text-textPrimary py-28 px-6 md:px-12 w-full relative overflow-hidden border-t border-borderSubtle transition-colors duration-500"
    >
      {/* Subtle Architectural Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(var(--accent-rgb),0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(var(--accent-rgb),0.03)_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none z-0" />

      {/* Ambient Glows */}
      <div className="absolute top-32 left-10 w-72 h-72 bg-primary rounded-full mix-blend-screen filter blur-[140px] opacity-15 pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-secondary rounded-full mix-blend-screen filter blur-[140px] opacity-15 pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Label */}
        <div className="text-[#FF4D6A] font-mono text-xs uppercase tracking-[0.2em] mb-4" data-aos="fade-up">
          01 · ABOUT
        </div>

        {/* Section Heading */}
        <h2
          className="text-4xl md:text-5xl lg:text-6xl font-black text-textPrimary tracking-tighter mb-14 leading-[1.05] transition-colors duration-500 max-w-3xl"
          data-aos="fade-up"
          data-aos-delay="50"
        >
          Engineer. Builder. Problem-solver.
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-[1.45fr_1fr] gap-10 lg:gap-14 items-start">
          {/* Left Column: Clean Editorial Bio + 2x2 Focus Grid */}
          <div className="space-y-10" data-aos="fade-right" data-aos-delay="100">
            <div className="space-y-5 text-textSecondary text-base md:text-lg leading-relaxed">
              <p className="text-textPrimary text-lg md:text-xl font-medium border-l-2 border-primary/70 pl-5">
                {personalInfo.aboutParagraphs[0]}
              </p>
              {personalInfo.aboutParagraphs.slice(1).map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {/* 2x2 Engineering Focus Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {focusAreas.map((area) => {
                const Icon = area.icon;
                return (
                  <div
                    key={area.title}
                    className="rounded-2xl p-5 bg-bgSurface/60 border border-borderSubtle hover:border-primary/40 transition-colors duration-300"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <span className="w-8 h-8 rounded-lg bg-primary/15 border border-primary/30 flex items-center justify-center text-[#FF4D6A]">
                        <Icon size={16} aria-hidden="true" />
                      </span>
                      <h3 className="text-sm font-bold text-textPrimary tracking-tight">
                        {area.title}
                      </h3>
                    </div>
                    <p className="text-xs text-textSecondary/85 leading-relaxed">
                      {area.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Terminal-Inspired Sticky Identity Card */}
          <aside
            data-aos="fade-left"
            data-aos-delay="150"
            className="glass-card rounded-3xl overflow-hidden lg:sticky lg:top-28 shadow-2xl transition-colors duration-500"
          >
            {/* Subtle Window Header Bar */}
            <div className="flex items-center justify-between px-6 py-3.5 bg-white/[0.02] border-b border-borderSubtle">
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF4D6A]/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
              </div>
              <span className="font-mono text-[11px] text-textSecondary/70 tracking-wider">
                system_profile.json
              </span>
            </div>

            <div className="p-7 sm:p-8">
              {/* Monogram + Identity */}
              <div className="flex items-center gap-4 pb-6 mb-6 border-b border-borderSubtle">
                <div className="w-14 h-14 rounded-2xl bg-primary/15 border border-primary/40 flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(217,4,41,0.2)]">
                  <span className="text-lg font-black tracking-tighter text-[#FF4D6A] select-none">
                    CM
                  </span>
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
                <div className="flex flex-wrap justify-between items-center gap-2">
                  <span className="text-textSecondary/70 uppercase tracking-widest">STATUS</span>
                  <span className="text-textPrimary font-semibold text-right inline-flex items-center gap-2">
                    <span className="relative flex h-2 w-2 shrink-0">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                    </span>
                    <span>Internships &amp; 2027 Roles</span>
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
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default About;
