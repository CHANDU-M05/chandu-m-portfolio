import { motion } from 'framer-motion';

const Contact = () => (
  <section id="contact" className="section-padding">
    <div className="container-custom">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }} viewport={{ once: true }} className="mb-16">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-[1px] bg-muted"></div>
          <span className="text-muted text-sm font-mono">CONTACT</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold nothing-headline">GET IN TOUCH</h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }} viewport={{ once: true }}>
          <p className="text-muted text-lg mb-8 leading-relaxed">
            Open to AI/ML roles, freelance projects, and collaborations.
            If you're building something interesting — let's talk.
          </p>
          <div className="space-y-4">
            <a href="mailto:chandum.genai@gmail.com"
              className="flex items-center gap-4 group text-sm font-mono text-muted hover:text-light transition-colors">
              <span className="w-8 h-[1px] bg-muted group-hover:bg-light transition-colors"></span>
              chandum.genai@gmail.com
            </a>
            <a href="https://github.com/CHANDU-M05" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-4 group text-sm font-mono text-muted hover:text-light transition-colors">
              <span className="w-8 h-[1px] bg-muted group-hover:bg-light transition-colors"></span>
              github.com/CHANDU-M05
            </a>
            <a href="https://www.linkedin.com/in/chandu-m05" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-4 group text-sm font-mono text-muted hover:text-light transition-colors">
              <span className="w-8 h-[1px] bg-muted group-hover:bg-light transition-colors"></span>
              linkedin.com/in/chandu-m05
            </a>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }} viewport={{ once: true }}
          className="border border-muted border-opacity-20 p-8">
          <div className="font-mono text-xs text-muted mb-6">QUICK MESSAGE</div>
          <div className="space-y-4">
            <input type="text" placeholder="YOUR NAME"
              className="w-full bg-transparent border border-muted border-opacity-20 px-4 py-3 text-sm font-mono text-light placeholder-muted focus:outline-none focus:border-opacity-60 transition-all" />
            <input type="email" placeholder="YOUR EMAIL"
              className="w-full bg-transparent border border-muted border-opacity-20 px-4 py-3 text-sm font-mono text-light placeholder-muted focus:outline-none focus:border-opacity-60 transition-all" />
            <textarea placeholder="YOUR MESSAGE" rows={4}
              className="w-full bg-transparent border border-muted border-opacity-20 px-4 py-3 text-sm font-mono text-light placeholder-muted focus:outline-none focus:border-opacity-60 transition-all resize-none" />
            <button className="nothing-btn w-full justify-center">
              SEND MESSAGE
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default Contact;
