import { useState } from 'react';
import { personalInfo } from '../data/portfolioData';

const ReferPitch = () => {
  const [showToast, setShowToast] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email).then(() => {
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    });
  };

  const pitchReasons = [
    {
      num: '01',
      title: 'I BUILD END-TO-END SYSTEMS',
      desc: 'Built KisanMitra, DocLens, HireMatch, and the Supply Chain Control Tower Agent (273 passing automated tests) with React, FastAPI, Python, and PostgreSQL.',
    },
    {
      num: '02',
      title: 'I COMBINE AI/ML + BACKEND',
      desc: 'Pursuing B.E. in CSE (8.38 CGPA) and developing multi-agent LangGraph pipelines, pgvector retrieval, and 60-day crop price forecasting models.',
    },
    {
      num: '03',
      title: 'I TEST & FIX REAL DEFECTS',
      desc: 'Resolved dependency, CORS, webhook-dedup, and deployment defects across a 196-file codebase with 42/43 backend tests passing and corrected a temporal-leakage flaw.',
    },
    {
      num: '04',
      title: 'I ENFORCE AI SAFETY CONTROLS',
      desc: 'At Deep Agent Labs, stopped high-risk refunds and customer deletions through runtime policy, risk, and intent controls with 18/18 automated tests passing.',
    },
    {
      num: '05',
      title: 'I DOCUMENT & AUDIT WORKFLOWS',
      desc: 'At FlyRank AI, investigated workflow behaviour, debugged implementation issues, and delivered structured documentation for technical and non-technical teams.',
    },
    {
      num: '06',
      title: 'I LEAD AND COORDINATE',
      desc: 'Secretary Operations at the Rotaract Club of Atria Institute of Technology; previously Vice President and Professional Development Director, running events and teams end to end.',
    },
  ];

  return (
    <section id="refer" className="w-full py-24 px-6 md:px-12 bg-bgPrimary border-t border-borderSubtle relative overflow-hidden transition-colors duration-500">
      <div className="max-w-4xl mx-auto relative z-10">
        {/* Section Label */}
        <div className="text-[#FF4D6A] font-mono text-xs uppercase tracking-[0.2em] mb-4 text-center" data-aos="fade-up">
          08 · REFER
        </div>

        {/* Pitch Card container */}
        <div className="bg-bgSurface/50 backdrop-blur-md border border-borderSubtle rounded-[2.5rem] p-8 md:p-16 lg:p-20 relative overflow-hidden shadow-2xl group hover:border-primary/45 transition-all duration-700" data-aos="zoom-in">
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-black text-textPrimary tracking-tighter leading-[1.05] mb-8 text-center transition-colors duration-500">
            Why Refer Me?
          </h2>
          <p className="text-textSecondary font-mono text-xs md:text-sm italic tracking-widest text-center mb-16 transition-colors duration-500">
            An honest pitch. No fluff.
          </p>

          {/* Grid of reasons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
            {pitchReasons.map((reason) => (
              <div 
                key={reason.num} 
                className="grid grid-cols-[50px_1fr] gap-6 items-start hover:-translate-y-1 transition-transform duration-300"
              >
                <div 
                  className="font-mono text-3xl font-black text-primary/30 leading-none select-none"
                 
                >
                  {reason.num}
                </div>
                <div>
                  <h3 
                    className="text-sm md:text-base font-bold text-textPrimary mb-2 tracking-wide transition-colors duration-500"
                   
                  >
                    {reason.title}
                  </h3>
                  <p className="text-textSecondary text-lg md:text-xl leading-relaxed mb-10 max-w-2xl font-medium transition-colors duration-500">
                    {reason.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Action CTAs + Resume */}
          <div id="resume" className="flex flex-wrap gap-4 justify-center items-center pt-2">
            <button
              onClick={copyEmail}
              className="bg-primary hover:bg-primaryHover text-white font-mono text-xs md:text-sm font-extrabold uppercase tracking-widest px-8 py-4 rounded-full border border-transparent shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
            >
              Copy My Email &rarr;
            </button>
            {personalInfo.resumeUrl ? (
              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-transparent hover:bg-bgElevated text-textPrimary font-mono text-xs md:text-sm font-extrabold uppercase tracking-widest px-8 py-4 rounded-full border border-borderSubtle hover:border-textPrimary hover:scale-105 active:scale-95 transition-all duration-300"
              >
                Download Resume &rarr;
              </a>
            ) : (
              <a
                href={`mailto:${personalInfo.email}?subject=Resume%20Request%20-%20Chandu%20M`}
                className="bg-transparent hover:bg-bgElevated text-textPrimary font-mono text-xs md:text-sm font-extrabold uppercase tracking-widest px-8 py-4 rounded-full border border-borderSubtle hover:border-textPrimary hover:scale-105 active:scale-95 transition-all duration-300"
              >
                Request Resume PDF &rarr;
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Floating Clipboard Toast Notification */}
      <div 
        className={`fixed bottom-10 left-1/2 transform -translate-x-1/2 bg-primary text-white font-mono text-xs font-bold px-6 py-3.5 rounded-full shadow-2xl z-50 pointer-events-none transition-all duration-500 ease-[cubic-bezier(0.175,0.885,0.32,1.275)] ${
          showToast ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-20 scale-90'
        }`}
      >
        Email copied! Now go draft that referral :)
      </div>
    </section>
  );
};

export default ReferPitch;
