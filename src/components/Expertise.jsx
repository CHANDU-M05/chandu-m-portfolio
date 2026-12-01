import { useRef, useState } from 'react';
import { useScroll, useSpring, useMotionValueEvent, motion } from 'framer-motion';

const ExpertiseCard = ({
  number,
  title,
  text,
  className,
  aosDelay,
  pathLength,
  containerRef,
}) => {
  const cardRef = useRef(null);
  const [isActive, setIsActive] = useState(false);

  useMotionValueEvent(pathLength, 'change', (latest) => {
    if (!cardRef.current || !containerRef.current) return;
    const cardRect = cardRef.current.getBoundingClientRect();
    const containerRefRect = containerRef.current.getBoundingClientRect();
    const relativeTop = cardRect.top - containerRefRect.top;
    const containerHeight = containerRefRect.height;

    // Activate card if the path line has reached it (plus a small offset)
    const cardActivationPoint = relativeTop + 50;
    const currentScrollPoint = latest * containerHeight;

    if (currentScrollPoint >= cardActivationPoint && !isActive) {
      setIsActive(true);
    } else if (currentScrollPoint < cardActivationPoint && isActive) {
      setIsActive(false);
    }
  });

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.8, delay: aosDelay ? parseInt(aosDelay) / 1000 : 0.2, type: 'spring', stiffness: 100 }}
      whileHover={{ scale: 1.05, rotate: 0 }}
      className={`w-72 sm:w-80 rounded-[2rem] p-2 relative flex flex-col items-center transition-all duration-700 z-10 ${className} ${
        isActive
          ? 'glass-card !border-primary shadow-[0_0_40px_var(--accent-glow-strong)] text-white'
          : 'glass-card border-borderSubtle shadow-lg hover:shadow-[0_10px_30px_var(--accent-glow)] hover:border-primary/50 text-textPrimary'
      }`}
    >
      <div className="absolute top-1/3 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/20 to-transparent z-0" />
      <div className="absolute top-2/3 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/20 to-transparent z-0" />

      <div className={`w-6 h-6 rounded-full absolute top-4 border z-10 flex items-center justify-center transition-all duration-500 ${isActive ? 'bg-primary border-white shadow-[0_0_15px_#fff]' : 'bg-bgPrimary border-borderSubtle'}`}>
        <div className={`w-2 h-2 rounded-full transition-all duration-500 ${isActive ? 'bg-white opacity-100' : 'bg-primary opacity-50'}`} />
      </div>

      <div
        className={`w-full h-full rounded-[1.5rem] mt-8 p-8 flex flex-col min-h-[220px] transition-colors duration-700 ${
          isActive ? 'bg-primary/10 backdrop-blur-md' : 'bg-transparent'
        }`}
      >
        <span
          className={`text-3xl font-black mb-2 tracking-tighter transition-colors duration-700 ${
            isActive ? 'text-[#FF4D6A] drop-shadow-[0_0_10px_rgba(255,42,42,0.8)]' : 'text-textSecondary/40'
          }`}
        >
          {number}
        </span>
        <h3 className="text-2xl font-black mb-3 tracking-tight transition-colors duration-700">
          {title}
        </h3>
        <p
          className={`text-sm leading-relaxed font-medium transition-colors duration-700 ${
            isActive ? 'text-white/95' : 'text-textSecondary'
          }`}
        >
          {text}
        </p>
      </div>
    </motion.div>
  );
};

const Expertise = () => {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  const pathLength = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 20,
    restDelta: 0.001,
  });

  return (
    <section id="expertise" ref={containerRef} className="bg-bgPrimary py-32 px-6 md:px-12 w-full relative overflow-hidden border-t border-borderSubtle transition-colors duration-500">

      {/* Ambient Red Glowing Blobs for Premium Aesthetic */}
      <div className="absolute top-[20%] left-[-10%] w-96 h-96 bg-primary rounded-full mix-blend-screen filter blur-[150px] opacity-20 animate-blob pointer-events-none" />
      <div className="absolute top-[60%] right-[-10%] w-[500px] h-[500px] bg-secondary rounded-full mix-blend-screen filter blur-[150px] opacity-15 animate-blob animation-delay-2000 pointer-events-none" />

      <div className="max-w-6xl mx-auto relative md:h-[1350px]">
        {/* Title Block */}
        <div
          data-aos="fade-up"
          className="md:absolute top-0 md:-top-10 left-0 md:w-[420px] lg:w-[450px] z-20 mb-16 md:mb-0"
        >
          <div className="inline-block border border-borderSubtle rounded-full px-4 py-1.5 text-xs font-bold text-textSecondary mb-6 shadow-sm backdrop-blur-md bg-bgSurface/50 uppercase tracking-widest transition-colors duration-500">
            My Expertise
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-black text-textPrimary tracking-tighter leading-[1.05] transition-colors duration-500">
            Building Modern Digital Solutions with Code &amp; AI
            <svg
              className="absolute -bottom-10 right-10 w-12 h-12 text-primary/30 transition-colors duration-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                d="M4 4 Q 10 10 15 15 M 15 15 L 10 15 M 15 15 L 15 10"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </h2>
          <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-borderSubtle to-transparent hidden lg:block -translate-y-1/2 transition-colors duration-500" />
          <p className="text-textSecondary text-base md:text-lg max-w-xs font-medium leading-relaxed mt-8 transition-colors duration-500">
            Combining backend engineering, AI/ML pipelines, and workflow automation to build reliable, well-documented systems.
          </p>
        </div>

        {/* Desktop Animated Connector Path */}
        <svg
          className="hidden md:block absolute top-0 left-0 w-full h-[1350px] pointer-events-none z-0"
          viewBox="0 0 1000 1350"
          preserveAspectRatio="none"
        >
          {/* Base Gray Dotted Line */}
          <path
            d="M 650,200 C 400,300 200,400 300,600 C 400,800 750,750 700,950 C 650,1150 400,1150 300,1200"
            fill="none"
            stroke="var(--border-color)"
            strokeWidth="2"
            strokeDasharray="8 10"
            className="transition-colors duration-500"
          />
          {/* Animated Mask */}
          <mask id="path-mask">
            <motion.path
              d="M 650,200 C 400,300 200,400 300,600 C 400,800 750,750 700,950 C 650,1150 400,1150 300,1200"
              fill="none"
              stroke="white"
              strokeWidth="20"
              style={{ pathLength }}
            />
          </mask>
          {/* Solid Dotted Overlay Line */}
          <path
            d="M 650,200 C 400,300 200,400 300,600 C 400,800 750,750 700,950 C 650,1150 400,1150 300,1200"
            fill="none"
            stroke="var(--accent-color)"
            strokeWidth="2"
            strokeDasharray="8 10"
            mask="url(#path-mask)"
            className="drop-shadow-[0_0_15px_rgba(255,42,42,0.8)] transition-colors duration-500"
          />
        </svg>

        {/* Mobile Vertical Dotted Line */}
        <svg
          className="md:hidden absolute top-0 left-[50%] -translate-x-1/2 w-4 h-[100%] pointer-events-none z-0"
          viewBox="0 0 4 100"
          preserveAspectRatio="none"
        >
          <path
            d="M 2,0 L 2,100"
            fill="none"
            stroke="var(--border-color)"
            strokeWidth="4"
            strokeDasharray="4 6"
            vectorEffect="non-scaling-stroke"
            className="transition-colors duration-500"
          />
          <mask id="path-mask-mobile">
            <motion.path
              d="M 2,0 L 2,100"
              fill="none"
              stroke="white"
              strokeWidth="4"
              style={{ pathLength }}
              vectorEffect="non-scaling-stroke"
            />
          </mask>
          <path
            d="M 2,0 L 2,100"
            fill="none"
            stroke="var(--accent-color)"
            strokeWidth="4"
            strokeDasharray="4 6"
            mask="url(#path-mask-mobile)"
            vectorEffect="non-scaling-stroke"
            className="drop-shadow-[0_0_10px_rgba(255,42,42,0.8)] transition-colors duration-500"
          />
        </svg>

        {/* Grid/Flex of Expertise Cards */}
        <div className="flex flex-col gap-12 items-center md:block relative z-10 w-full pt-4 md:pt-0 pb-12 md:pb-0">
          <ExpertiseCard
            number="01"
            title="AI & Multi-Agent Systems"
            text="Designing LLM pipelines, pgvector retrieval, and multi-agent workflows with runtime policy, risk, and intent controls."
            className="md:absolute md:top-[10px] md:right-[5%] lg:right-[10%] rotate-2 md:rotate-3"
            aosDelay="100"
            pathLength={pathLength}
            containerRef={containerRef}
          />
          <ExpertiseCard
            number="02"
            title="Backend & API Engineering"
            text="Building FastAPI and Node.js services, REST APIs, webhook handlers, and PostgreSQL/MySQL/MongoDB data layers with automated test coverage."
            className="md:absolute md:top-[525px] md:left-[5%] lg:left-[10%] -rotate-2 md:-rotate-3"
            aosDelay="200"
            pathLength={pathLength}
            containerRef={containerRef}
          />
          <ExpertiseCard
            number="03"
            title="Automation & Integrations"
            text="Connecting n8n, Google Workspace, and Telegram Bot API workflows to eliminate manual operations and keep documentation consistent."
            className="md:absolute md:top-[775px] md:right-[5%] lg:right-[10%] rotate-2 md:rotate-3"
            aosDelay="300"
            pathLength={pathLength}
            containerRef={containerRef}
          />
          <ExpertiseCard
            number="04"
            title="Support & Troubleshooting"
            text="Diagnosing CORS, dependency, and deployment defects through log and root-cause analysis, workflow auditing, and clear documentation."
            className="md:absolute md:top-[1125px] md:left-[5%] lg:left-[10%] -rotate-2 md:-rotate-3"
            aosDelay="400"
            pathLength={pathLength}
            containerRef={containerRef}
          />

          {/* Decorative handwriting text */}
          <div
            data-aos="fade-in"
            data-aos-delay="600"
            className="hidden md:block absolute top-[1250px] left-[60%] font-['Caveat',cursive] text-3xl text-[#FF4D6A] rotate-6 drop-shadow-[0_0_8px_rgba(255,42,42,0.4)]"
          >
            Turning ideas into reality!
          </div>
        </div>
      </div>
    </section>
  );
};

export default Expertise;
