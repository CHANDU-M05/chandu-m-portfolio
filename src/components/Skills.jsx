import { motion } from 'framer-motion';
import { skillsData } from '../data/portfolioData';

const Skills = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 12 },
    },
  };

  const badgeVariants = {
    initial: { scale: 1 },
    hover: {
      scale: 1.08,
      transition: { type: 'spring', stiffness: 400, damping: 10 },
    },
  };

  const SkillCategoryCard = ({ category, skills }) => (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -8, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
      className="group relative glass-card rounded-3xl p-8 h-full shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all duration-500"
    >
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/0 via-primary/0 to-primary/0 group-hover:from-primary/5 group-hover:to-primary/5 transition-all duration-500 pointer-events-none" />
      
      <div className="relative z-10">
        <h3 className="text-xl font-bold text-textPrimary mb-6 tracking-tight transition-colors duration-500">
          {category}
        </h3>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill, i) => (
            <motion.span
              key={i}
              variants={badgeVariants}
              initial="initial"
              whileHover="hover"
              className="inline-block px-4 py-2 text-sm font-medium text-textSecondary bg-bgPrimary border border-borderSubtle hover:bg-textPrimary/5 hover:border-primary/45 rounded-full transition-all duration-300 select-none hover:text-textPrimary"
            >
              {skill}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.div>
  );

  return (
        <section id="skills" className="bg-bgPrimary py-32 px-6 md:px-12 w-full relative overflow-hidden border-t border-borderSubtle transition-colors duration-500">
      {/* Node Matrix Dotted Background */}
      <div className="absolute inset-0 z-0 opacity-100" style={{ backgroundImage: "radial-gradient(rgba(217,4,41,0.25) 1.5px, transparent 1.5px)", backgroundSize: "30px 30px" }}></div>
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary rounded-full mix-blend-screen filter blur-[150px] opacity-10 pointer-events-none animate-pulse-slow"></div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-20 text-center"
        >
          <div className="mb-6">
            <span className="inline-block text-xs font-bold text-textSecondary uppercase tracking-widest px-4 py-1.5 bg-bgSurface/50 border border-borderSubtle rounded-full transition-colors duration-500">
              Technical Stack
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-textPrimary mb-6 tracking-tighter transition-colors duration-500">
            Technologies I Work With
          </h2>
          <p className="text-lg text-textSecondary font-normal max-w-2xl mx-auto transition-colors duration-500">
            Core technologies across AI/ML, backend APIs, databases, automation, and production support.
          </p>
        </motion.div>

        {/* Staggered Grid of Category Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6"
        >
          {skillsData.map((categoryData, idx) => (
            <SkillCategoryCard
              key={idx}
              category={categoryData.category}
              skills={categoryData.skills}
              index={idx}
            />
          ))}
        </motion.div>
      </div>

      {/* Decorative background blurring light blobs */}
      <motion.div
        animate={{ y: [0, 8, 0], opacity: [0.03, 0.06, 0.03] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-10 right-10 w-32 h-32 bg-primary rounded-full blur-3xl pointer-events-none"
      />
      <motion.div
        animate={{ y: [0, -8, 0], opacity: [0.02, 0.04, 0.02] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-20 left-5 w-40 h-40 bg-primary rounded-full blur-3xl pointer-events-none"
      />
    </section>
  );
};

export default Skills;
