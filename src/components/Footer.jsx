import { motion } from 'framer-motion';

const Footer = () => (
  <footer className="py-8 border-t border-muted border-opacity-10">
    <div className="container-custom flex flex-col md:flex-row justify-between items-center gap-4">
      <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }} viewport={{ once: true }}
        className="font-mono text-xs text-muted">
        © {new Date().getFullYear()} CHANDU M — ALL RIGHTS RESERVED
      </motion.div>
      <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }} viewport={{ once: true }}
        className="flex gap-6">
        <a href="https://github.com/CHANDU-M05" target="_blank" rel="noopener noreferrer"
          className="font-mono text-xs text-muted hover:text-light transition-colors">GITHUB</a>
        <a href="https://www.linkedin.com/in/chandu-m05" target="_blank" rel="noopener noreferrer"
          className="font-mono text-xs text-muted hover:text-light transition-colors">LINKEDIN</a>
        <a href="mailto:chandum.genai@gmail.com"
          className="font-mono text-xs text-muted hover:text-light transition-colors">EMAIL</a>
      </motion.div>
    </div>
  </footer>
);

export default Footer;
