import { GraduationCap, Users } from 'lucide-react';
import { leadershipData, educationData } from '../data/portfolioData';

const LeadershipEducation = () => {
  return (
    <section
      id="leadership"
      className="bg-bgPrimary text-textPrimary py-32 px-6 md:px-12 relative overflow-hidden w-full border-t border-borderSubtle transition-colors duration-500"
    >
      <div className="absolute bottom-10 left-[-10%] w-96 h-96 bg-secondary rounded-full mix-blend-screen filter blur-[160px] opacity-15 pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="mb-16 max-w-2xl" data-aos="fade-up">
          <div className="inline-block border border-borderSubtle rounded-full px-4 py-1.5 text-xs font-bold text-textSecondary mb-6 shadow-sm backdrop-blur-md bg-bgSurface/50 uppercase tracking-widest transition-colors duration-500">
            Leadership &amp; Education
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-textPrimary tracking-tighter leading-[1.05] transition-colors duration-500">
            Community &amp; Academic Foundation
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Leadership Card */}
          <div className="glass-card rounded-3xl p-8 flex flex-col justify-between" data-aos="fade-up">
            <div>
              <div className="flex items-start justify-between gap-4 mb-6">
                <div>
                  <span className="text-xs font-mono uppercase tracking-widest text-[#FF4D6A] font-bold block mb-2">
                    Leadership
                  </span>
                  <h3 className="text-2xl font-black text-textPrimary tracking-tight">
                    {leadershipData.organization}
                  </h3>
                </div>
                <div className="w-10 h-10 rounded-full bg-bgPrimary border border-borderSubtle flex items-center justify-center shrink-0 text-primary">
                  <Users size={18} />
                </div>
              </div>

              <div className="space-y-2 mb-6 border-b border-borderSubtle pb-5">
                {leadershipData.roles.map((role) => (
                  <div key={role.title} className="flex flex-wrap justify-between items-center gap-2 text-xs font-mono">
                    <span className="text-textPrimary font-bold">{role.title}</span>
                    <span className="text-textSecondary/80">{role.period}</span>
                  </div>
                ))}
              </div>

              <ul className="space-y-3 text-sm text-textSecondary leading-relaxed list-disc pl-5">
                {leadershipData.bullets.map((bullet, idx) => (
                  <li key={idx}>{bullet}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Education Card */}
          <div className="glass-card rounded-3xl p-8 flex flex-col justify-between" data-aos="fade-up" data-aos-delay="100">
            <div>
              <div className="flex items-start justify-between gap-4 mb-6">
                <div>
                  <span className="text-xs font-mono uppercase tracking-widest text-[#FF4D6A] font-bold block mb-2">
                    {educationData.period}
                  </span>
                  <h3 className="text-2xl font-black text-textPrimary tracking-tight">
                    {educationData.degree}
                  </h3>
                  <p className="text-textSecondary font-semibold text-sm mt-1">
                    {educationData.institution} · {educationData.location}
                  </p>
                </div>
                <div className="w-10 h-10 rounded-full bg-bgPrimary border border-borderSubtle flex items-center justify-center shrink-0 text-primary">
                  <GraduationCap size={18} />
                </div>
              </div>

              <div className="flex items-center justify-between border-y border-borderSubtle py-3 mb-6 font-mono text-xs">
                <span className="text-textSecondary/80 uppercase tracking-widest">CGPA</span>
                <span className="text-textPrimary font-bold">{educationData.cgpa} / 10.0</span>
              </div>

              <div>
                <p className="text-xs font-mono uppercase tracking-widest text-textSecondary/80 mb-3">
                  Relevant Coursework
                </p>
                <div className="flex flex-wrap gap-2">
                  {educationData.coursework.map((course) => (
                    <span
                      key={course}
                      className="px-3 py-1.5 text-xs font-medium rounded-full bg-bgPrimary border border-borderSubtle text-textSecondary"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeadershipEducation;

