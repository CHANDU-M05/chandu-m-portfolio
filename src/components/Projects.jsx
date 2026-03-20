import { motion } from 'framer-motion';

const projects = [
  {
    id: "01",
    title: "DocLens",
    description: "Multimodal document intelligence tool. Upload PDFs or images and ask questions — powered by Gemini Vision + LangChain RAG pipeline.",
    tags: ["Gemini", "LangChain", "Streamlit", "RAG"],
    link: "https://github.com/CHANDU-M05/DocLens"
  },
  {
    id: "02",
    title: "GoodFoods",
    description: "AI-powered food recommendation engine. Suggests recipes based on available ingredients using semantic search and nutritional context.",
    tags: ["Python", "OpenAI", "FastAPI", "FAISS"],
    link: "https://github.com/CHANDU-M05/GoodFoods"
  },
  {
    id: "03",
    title: "DiagnoAI",
    description: "Medical symptom analyser that triages user-reported symptoms and suggests likely conditions with confidence scores.",
    tags: ["LangChain", "GPT-4", "Streamlit", "Medical NLP"],
    link: "https://github.com/CHANDU-M05/DiagnoAI"
  },
  {
    id: "04",
    title: "HireMatch",
    description: "Resume-to-JD matching tool. Parses resumes and job descriptions, scores compatibility, and suggests skill gaps using embeddings.",
    tags: ["Python", "OpenAI Embeddings", "FastAPI", "React"],
    link: "https://github.com/CHANDU-M05/HireMatch"
  },
  {
    id: "05",
    title: "InsightAI",
    description: "Conversational data analyst. Connect a CSV or database, ask questions in plain English, get charts and summaries instantly.",
    tags: ["LangChain", "Pandas", "Plotly", "Streamlit"],
    link: "https://github.com/CHANDU-M05/InsightAI"
  }
];

const Projects = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="projects" className="section-padding">
      <div className="container-custom">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }} viewport={{ once: true }} className="mb-16">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-[1px] bg-muted"></div>
            <span className="text-muted text-sm font-mono">PROJECTS</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold nothing-headline">SELECTED WORK</h2>
        </motion.div>

        <motion.div variants={containerVariants} initial="hidden" whileInView="visible"
          viewport={{ once: true }} className="space-y-6">
          {projects.map((project) => (
            <motion.div key={project.id} variants={itemVariants}>
              <a href={project.link} target="_blank" rel="noopener noreferrer"
                className="group block border border-muted border-opacity-20 p-6 md:p-8 hover:border-opacity-60 transition-all duration-300 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-0 h-[1px] bg-light group-hover:w-full transition-all duration-500"></div>
                <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
                  <span className="font-mono text-xs text-muted shrink-0">{project.id}</span>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2 group-hover:text-gradient transition-all">{project.title}</h3>
                    <p className="text-muted text-sm leading-relaxed">{project.description}</p>
                  </div>
                  <div className="flex flex-wrap gap-2 md:max-w-xs">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-xs font-mono border border-muted border-opacity-30 px-2 py-1 text-muted">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <svg className="w-5 h-5 text-muted group-hover:text-light group-hover:translate-x-1 transition-all shrink-0 hidden md:block"
                    fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </div>
              </a>
            </motion.div>
          ))}
        </motion.div>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }} viewport={{ once: true }} className="mt-10">
          <a href="https://github.com/CHANDU-M05" target="_blank" rel="noopener noreferrer"
            className="nothing-btn inline-flex items-center group">
            ALL PROJECTS ON GITHUB
            <svg className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform"
              fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
