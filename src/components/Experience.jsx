import { Briefcase } from 'lucide-react';
import { experienceData } from '../data/portfolioData';

const Experience = () => {
  return (
    <section
      id="experience"
      className="bg-bgPrimary text-textPrimary py-32 px-6 md:px-12 relative overflow-hidden w-full border-t border-borderSubtle transition-colors duration-500"
    >
      <div className="absolute top-20 right-[-10%] w-96 h-96 bg-primary rounded-full mix-blend-screen filter blur-[160px] opacity-10 pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="mb-16 max-w-2xl" data-aos="fade-up">
          <div className="inline-block border border-borderSubtle rounded-full px-4 py-1.5 text-xs font-bold text-textSecondary mb-6 shadow-sm backdrop-blur-md bg-bgSurface/50 uppercase tracking-widest transition-colors duration-500">
            Work Experience
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-textPrimary tracking-tighter leading-[1.05] transition-colors duration-500">
            Internships &amp; Engineering Impact
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {experienceData.map((item, idx) => (
            <div
              key={`${item.company}-${item.period}`}
              data-aos="fade-up"
              data-aos-delay={idx * 100}
              className="glass-card rounded-3xl p-8 flex flex-col justify-between transition-all duration-500"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div>
                    <span className="text-xs font-mono uppercase tracking-widest text-[#FF4D6A] font-bold block mb-2">
                      {item.period}
                    </span>
                    <h3 className="text-2xl font-black text-textPrimary tracking-tight">
                      {item.role}
                    </h3>
                    <p className="text-textSecondary font-semibold text-sm mt-1">
                      {item.company}
                    </p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-bgPrimary border border-borderSubtle flex items-center justify-center shrink-0 text-primary">
                    <Briefcase size={18} />
                  </div>
                </div>

                <ul className="space-y-3 text-sm text-textSecondary leading-relaxed list-disc pl-5">
                  {item.bullets.map((bullet, bIdx) => (
                    <li key={bIdx}>{bullet}</li>
                  ))}
                </ul>
              </div>

              {item.tags && item.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-6 pt-5 border-t border-borderSubtle">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-[11px] font-semibold rounded-full bg-bgPrimary border border-borderSubtle text-textSecondary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;

