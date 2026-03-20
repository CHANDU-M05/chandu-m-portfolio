import { motion } from 'framer-motion';

const skillGroups = [
  {
    category: "AI / LLM",
    skills: ["LangChain", "LlamaIndex", "OpenAI API", "Gemini API", "Hugging Face", "RAG", "Prompt Engineering", "Fine-tuning"]
  },
  {
    category: "Languages",
    skills: ["Python", "JavaScript", "TypeScript", "SQL", "Bash"]
  },
  {
    category: "Frameworks & Tools",
    skills: ["FastAPI", "Streamlit", "React", "Next.js", "Docker", "Git"]
  },
  {
    category: "Data & Vector",
    skills: ["FAISS", "Pinecone", "Pandas", "NumPy", "PostgreSQL", "MongoDB"]
  }
];

const Skills = () => (
  <section id="skills" className="section-padding bg-secondary bg-opacity-30">
    <div className="container-custom">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }} viewport={{ once: true }} className="mb-16">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-[1px] bg-muted"></div>
          <span className="text-muted text-sm font-mono">SKILLS</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold nothing-headline">TECH STACK</h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {skillGroups.map((group, i) => (
          <motion.div key={group.category} initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: i * 0.1 }}
            viewport={{ once: true }}>
            <div className="flex items-center gap-3 mb-5">
              <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="text-sm font-mono tracking-widest text-muted">{group.category}</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {group.skills.map(skill => (
                <span key={skill}
                  className="font-mono text-xs border border-muted border-opacity-20 px-3 py-2 hover:border-opacity-60 transition-all cursor-default">
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
