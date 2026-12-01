import { useRef } from 'react';
import { useScroll, useSpring, motion } from 'framer-motion';

const ExpertiseCard = ({ number, title, text, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay, type: 'spring', stiffness: 100 }}
      whileHover={{ y: -4 }}
      className="w-full rounded-[2rem] p-2 relative flex flex-col glass-card border-borderSubtle shadow-lg hover:shadow-[0_10px_30px_var(--accent-glow)] hover:border-primary/50 text-textPrimary transition-all duration-500"
    >
      <div className="w-full h-full rounded-[1.5rem] p-7 sm:p-8 flex flex-col">
        <div className="flex items-center justify-between mb-4">
          <span className="text-3xl font-black tracking-tighter text-[#FF4D6A]">
            {number}
          </span>
          <div className="w-5 h-5 rounded-full border border-borderSubtle bg-bgPrimary flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-primary" />
          </div>
        </div>
        <h3 className="text-2xl font-black mb-3 tracking-tight text-textPrimary">
          {title}
        </h3>
        <p className="text-sm leading-relaxed font-medium text-textSecondary">
          {text}
        </p>
      </div>
    </motion.div>
  );
};

const expertiseItems = [
  {
    number: '01',
    title: 'AI & Multi-Agent Systems',
    text: 'Designing LLM pipelines, pgvector retrieval, and multi-agent workflows with runtime policy, risk, and intent controls.',
  },
  {
    number: '02',
    title: 'Backend & API Engineering',
    text: 'Building FastAPI and Node.js services, REST APIs, webhook handlers, and PostgreSQL/MySQL/MongoDB data layers with automated test coverage.',
  },
  {
    number: '03',
    title: 'Automation & Integrations',
    text: 'Connecting n8n, Google Workspace, and Telegram Bot API workflows to eliminate manual operations and keep documentation consistent.',
  },
  {
    number: '04',
    title: 'Support & Troubleshooting',
    text: 'Diagnosing CORS, dependency, and deployment defects through log and root-cause analysis, workflow auditing, and clear documentation.',
  },
];

const Expertise = () => {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 20,
    restDelta: 0.001,
  });

  return (
    <section
      id="expertise"
      ref={containerRef}
      className="bg-bgPrimary py-32 px-6 md:px-12 w-full relative overflow-hidden border-t border-borderSubtle transition-colors duration-500"
    >
      {/* Ambient Red Glowing Blobs */}
      <div className="absolute top-[20%] left-[-10%] w-96 h-96 bg-primary rounded-full mix-blend-screen filter blur-[150px] opacity-20 animate-blob pointer-events-none" />
      <div className="absolute top-[60%] right-[-10%] w-[500px] h-[500px] bg-secondary rounded-full mix-blend-screen filter blur-[150px] opacity-15 animate-blob animation-delay-2000 pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Title Block */}
        <div className="max-w-2xl mb-16" data-aos="fade-up">
          <div className="inline-block border border-borderSubtle rounded-full px-4 py-1.5 text-xs font-bold text-textSecondary mb-6 shadow-sm backdrop-blur-md bg-bgSurface/50 uppercase tracking-widest transition-colors duration-500">
            My Expertise
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-textPrimary tracking-tighter leading-[1.05] transition-colors duration-500">
            Building Modern Digital Solutions with Code &amp; AI
          </h2>
          <p className="text-textSecondary text-base md:text-lg max-w-xl font-medium leading-relaxed mt-6 transition-colors duration-500">
            Combining backend engineering, AI/ML pipelines, and workflow automation to build reliable, well-documented systems.
          </p>
        </div>

        {/* Responsive Timeline + Cards Grid (no fixed height or absolute overlap) */}
        <div className="relative pl-6 md:pl-10">
          {/* Vertical Track */}
          <div className="absolute top-2 bottom-2 left-1.5 md:left-3 w-[2px] bg-borderSubtle" aria-hidden="true" />
          <motion.div
            style={{ scaleY, transformOrigin: 'top' }}
            className="absolute top-2 bottom-2 left-1.5 md:left-3 w-[2px] bg-primary shadow-[0_0_12px_rgba(217,4,41,0.7)]"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {expertiseItems.map((item, idx) => (
              <ExpertiseCard
                key={item.number}
                number={item.number}
                title={item.title}
                text={item.text}
                delay={idx * 0.08}
              />
            ))}
          </div>
        </div>

        {/* Decorative handwriting text */}
        <div className="mt-12 text-right">
          <span className="font-['Caveat',cursive] text-3xl text-[#FF4D6A] inline-block rotate-2">
            Turning ideas into reality!
          </span>
        </div>
      </div>
    </section>
  );
};

export default Expertise;
