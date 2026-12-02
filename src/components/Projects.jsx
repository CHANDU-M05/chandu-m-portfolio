import { engineeringMetrics, otherProjects, projectsData } from '../data/portfolioData';

const Projects = () => {
  return (
    <section
      id="projects"
      className="bg-bgPrimary text-textPrimary py-32 px-6 md:px-12 relative overflow-hidden w-full border-t border-borderSubtle transition-colors duration-500"
    >
      {/* Crisp White Architectural Grid Background */}
      <div className="absolute inset-0 z-0 opacity-100" style={{ backgroundImage: "linear-gradient(to right, rgba(255,255,255,0.09) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.09) 1px, transparent 1px)", backgroundSize: "50px 50px" }}></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary rounded-full mix-blend-screen filter blur-[200px] opacity-10 pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Title Section */}
        <div className="mb-20 relative max-w-2xl" data-aos="fade-up">
          <div className="inline-block border border-borderSubtle rounded-full px-4 py-1.5 text-xs font-bold text-textSecondary mb-6 shadow-sm backdrop-blur-md bg-bgSurface/50 uppercase tracking-widest transition-colors duration-500">
            Featured Work
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-black text-textPrimary tracking-tighter leading-[1.05] transition-colors duration-500">
            Projects That Define My Journey
            <svg
              className="absolute -bottom-4 left-0 w-48 h-3 text-primary/40"
              viewBox="0 0 100 10"
              preserveAspectRatio="none"
            >
              <path
                d="M0,5 Q50,10 100,5"
                fill="none"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
          </h2>
          <p className="text-textSecondary text-base md:text-lg font-medium leading-relaxed mt-8 transition-colors duration-500">
            A curated portfolio of production-grade platforms, full-stack microservices, and AI models
            built for scale and speed.
          </p>
        </div>

        {/* Featured Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
          {projectsData.map((project, idx) => {
            return (
              <div
                key={project.id}
                data-aos="fade-up"
                data-aos-delay={idx * 100}
                className="group glass-card rounded-3xl p-1.5 relative flex flex-col items-center hover:border-primary/45 transition-all duration-700"
              >
                {/* Card Inner */}
                <div className="w-full h-full rounded-[1.4rem] p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="text-xs uppercase tracking-wider font-extrabold text-[#FF4D6A]">
                        {project.category}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider border ${
                          project.status === 'Live Application'
                            ? 'border-emerald-400/40 text-emerald-300 bg-emerald-950/30'
                            : 'border-white/15 text-textSecondary/80 bg-bgPrimary'
                        }`}
                      >
                        {project.status}
                      </span>
                    </div>
                    <h3 className="text-2xl font-black text-textPrimary tracking-tight mb-3 group-hover:text-[#FF4D6A] transition-colors duration-300">
                      {project.title}
                    </h3>
                    <div className="space-y-2 text-textSecondary text-xs md:text-sm leading-relaxed font-medium mb-4">
                      {project.problem && (
                        <p>
                          <span className="text-textPrimary font-bold">Problem: </span>
                          {project.problem}
                        </p>
                      )}
                      {project.approach && (
                        <p>
                          <span className="text-textPrimary font-bold">Built: </span>
                          {project.approach}
                        </p>
                      )}
                      {project.frontend && (
                        <p>
                          <span className="text-textPrimary font-bold">Frontend: </span>
                          {project.frontend}
                        </p>
                      )}
                      {project.result && (
                        <p>
                          <span className="text-textPrimary font-bold">Verified: </span>
                          {project.result}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 text-[10px] md:text-xs font-bold rounded-md bg-bgPrimary border border-borderSubtle text-textSecondary transition-colors duration-500"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Links */}
                    {(project.live || project.github || project.docs) && (
                      <div className="flex flex-wrap items-center gap-5 border-t border-borderSubtle pt-4 transition-colors duration-500">
                        {project.live && (
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs font-black text-emerald-300 hover:text-emerald-200 inline-flex items-center gap-1 transition-colors duration-300"
                          >
                            Live App ↗
                          </a>
                        )}
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs font-black text-textPrimary hover:text-[#FF4D6A] inline-flex items-center gap-1 transition-colors duration-300"
                          >
                            Source Code ↗
                          </a>
                        )}
                        {project.docs && (
                          <a
                            href={project.docs}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs font-black text-textSecondary hover:text-white inline-flex items-center gap-1 transition-colors duration-300"
                          >
                            Docs ↗
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Engineering at Work — Verified Metrics */}
        <div className="mt-24">
          <div className="flex items-center gap-4 mb-8" data-aos="fade-up">
            <h3 className="text-2xl md:text-3xl font-black tracking-tight text-textPrimary transition-colors duration-500">
              Engineering at Work
            </h3>
            <div className="h-[1px] bg-borderSubtle flex-grow transition-colors duration-500" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {engineeringMetrics.map((metric, idx) => (
              <div
                key={metric.project}
                data-aos="fade-up"
                data-aos-delay={idx * 70}
                className="glass-card rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="text-3xl font-black tracking-tight text-[#FF4D6A] block">
                    {metric.value}
                  </span>
                  <p className="text-sm font-bold text-textPrimary mt-2">{metric.label}</p>
                  <p className="text-[11px] font-mono text-textSecondary/70 uppercase tracking-wider mt-0.5">
                    {metric.project}
                  </p>
                </div>
                <p className="text-xs text-textSecondary/85 leading-relaxed mt-4 pt-3 border-t border-borderSubtle">
                  {metric.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* System Logs & Other Repositories Section */}
        <div className="mt-28">
          <div className="flex items-center gap-4 mb-10" data-aos="fade-up">
            <h3 className="text-2xl md:text-3xl font-black tracking-tight text-textPrimary transition-colors duration-500">
              System Logs & Other Repositories
            </h3>
            <div className="h-[1px] bg-borderSubtle flex-grow transition-colors duration-500" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {otherProjects.map((repo, idx) => (
              <a
                key={repo.title}
                href={repo.github}
                target="_blank"
                rel="noopener noreferrer"
                data-aos="fade-up"
                data-aos-delay={idx * 50}
                className="group glass-card rounded-2xl p-5 hover:border-primary/45 transition-all duration-300 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h4 className="font-extrabold text-sm md:text-base text-textPrimary group-hover:text-primary transition-colors duration-300 truncate">
                      {repo.title}
                    </h4>
                    <span className="px-3 py-1 rounded-full bg-bgPrimary border border-borderSubtle text-textPrimary text-[10px] uppercase font-bold tracking-widest shrink-0 transition-colors duration-500">
                      {repo.lang}
                    </span>
                  </div>
                  <p className="text-xs text-textSecondary/85 leading-relaxed line-clamp-3">
                    {repo.description}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Bottom decorative tagline */}
        <div data-aos="fade-in" className="text-center mt-20 relative">
          <div className="font-['Caveat',cursive] text-3xl text-primary inline-block transform rotate-1">
            Reviewing architecture matrices continuous...
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;