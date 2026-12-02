import { useState } from 'react';
import AnimatedBackground from './AnimatedBackground';
import { motion } from 'framer-motion';
import { Mail, MapPin, Send, Loader2, CheckCircle, AlertCircle, Github, Linkedin, Twitter } from 'lucide-react';
import { personalInfo, socialLinks } from '../data/portfolioData';

const getSocialIcon = (iconName) => {
  switch (iconName.toLowerCase()) {
    case 'github': return Github;
    case 'linkedin': return Linkedin;
    case 'twitter': return Twitter;
    default: return Mail;
  }
};

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    botcheck: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    setSubmitError('');

    if (formData.botcheck) {
      return;
    }

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedSubject = formData.subject.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedSubject || !trimmedMessage) {
      setSubmitError('Please fill in all required fields.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setSubmitError('Please enter a valid email address.');
      return;
    }

    const accessKey = import.meta.env.VITE_FORM_KEY;
    if (!accessKey) {
      setSubmitError('Contact form is not configured yet.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: trimmedName,
          email: trimmedEmail,
          subject: trimmedSubject,
          message: trimmedMessage,
          botcheck: formData.botcheck,
        }),
      });

      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Failed to send message.');
      }

      setIsSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '', botcheck: false });
      setTimeout(() => {
        setIsSubmitted(false);
      }, 5000);
    } catch (err) {
      setSubmitError(err.message || 'Unable to send message right now.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
    }
  };

  return (
    <section id="contact" className="w-full bg-transparent py-32 px-6 md:px-12 relative overflow-hidden border-t border-borderSubtle font-sans transition-colors duration-500">
      <AnimatedBackground />
            {/* Cinematic Vignette Overlay for Terminal Vibe */}
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-bgPrimary via-bgPrimary/80 to-transparent mix-blend-multiply pointer-events-none"></div>
      <div
        className="absolute inset-0 z-0 opacity-20 mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
      
      {/* Decorative gradient blur */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary rounded-full mix-blend-multiply filter blur-[150px] opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative w-full z-10">
        {/* Section Header */}
        <div className="mb-16 md:mb-24">
          <div className="inline-block border border-borderSubtle rounded-full px-4 py-1.5 text-xs font-bold text-textSecondary mb-6 shadow-sm backdrop-blur-md bg-bgSurface/50 uppercase tracking-widest relative z-10 transition-colors duration-500">
            Get In Touch
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-black text-textPrimary tracking-tighter leading-[1.05] transition-colors duration-500">
            Let's build something <span className="text-primary">great.</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-20">
          {/* Left Column: Contact Info */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.1 } }
            }}
            className="lg:col-span-2 space-y-12"
          >
            <motion.div variants={itemVariants}>
              <h3 className="text-2xl font-black text-textPrimary tracking-tight mb-4 transition-colors duration-500">
                Contact Information
              </h3>
              <p className="text-textSecondary font-medium text-sm md:text-base leading-relaxed max-w-sm transition-colors duration-500">
                Feel free to reach out through any of the following channels. I typically respond within 24 hours.
              </p>
            </motion.div>

            {/* Contact Details Cards */}
            <motion.div variants={itemVariants} className="space-y-4">
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-5 p-5 bg-bgSurface border border-borderSubtle rounded-2xl hover:border-primary/40 hover:bg-bgPrimary/60 transition-all duration-300 group shadow-lg"
              >
                <div className="w-12 h-12 rounded-full bg-bgPrimary flex items-center justify-center border border-borderSubtle group-hover:bg-primary group-hover:border-primary group-hover:text-white transition-colors duration-300">
                  <Mail size={20} className="text-textSecondary group-hover:text-white transition-colors duration-500" />
                </div>
                <div>
                  <p className="text-[10px] text-textSecondary/70 font-mono uppercase tracking-widest mb-1 transition-colors duration-500">Email</p>
                  <p className="font-bold text-textPrimary/90 group-hover:text-white transition-colors text-sm sm:text-base transition-colors duration-500">
                    {personalInfo.email}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-5 p-5 bg-bgSurface border border-borderSubtle rounded-2xl shadow-lg transition-colors duration-500">
                <div className="w-12 h-12 rounded-full bg-bgPrimary flex items-center justify-center border border-borderSubtle transition-colors duration-500">
                  <MapPin size={20} className="text-textSecondary transition-colors duration-500" />
                </div>
                <div>
                  <p className="text-[10px] text-textSecondary/70 font-mono uppercase tracking-widest mb-1 transition-colors duration-500">Location</p>
                  <p className="font-bold text-textPrimary/90 text-sm sm:text-base transition-colors duration-500">{personalInfo.location}</p>
                </div>
              </div>
            </motion.div>

            {/* Social Links */}
            <motion.div variants={itemVariants}>
              <h4 className="text-sm font-bold text-textSecondary uppercase tracking-widest mb-6 transition-colors duration-500">Connect with me</h4>
              <div className="flex gap-4">
                {socialLinks.map((link) => {
                  const Icon = getSocialIcon(link.icon);
                  return (
                    <a
                      key={link.name}
                      href={link.url}
                      target={link.url.startsWith('mailto') ? undefined : '_blank'}
                      rel={link.url.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                      className="w-14 h-14 bg-bgSurface border border-borderSubtle rounded-full flex items-center justify-center text-textSecondary hover:text-white hover:bg-primary hover:border-primary transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg"
                      aria-label={link.name}
                    >
                      <Icon size={20} />
                    </a>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-3"
          >
            <div className="bg-[#0A0A0A]/80 backdrop-blur-md border border-white/10 p-8 md:p-12 rounded-[2rem] shadow-2xl relative overflow-hidden transition-colors duration-500">
              {/* Internal decorative line */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
              
              <form onSubmit={handleSubmit} className="space-y-6 md:space-y-8">
                {/* Honeypot field for spam protection */}
                <input
                  type="checkbox"
                  name="botcheck"
                  checked={formData.botcheck}
                  onChange={handleChange}
                  className="hidden"
                  style={{ display: 'none' }}
                  tabIndex={-1}
                  autoComplete="off"
                />
                <div className="grid sm:grid-cols-2 gap-6 md:gap-8">
                  <div>
                    <label htmlFor="name" className="block text-[10px] font-mono text-textSecondary/70 uppercase tracking-widest mb-3 transition-colors duration-500">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="John Doe"
                      className="w-full bg-[#050505]/85 text-white caret-[#FF4D6A] rounded-xl px-5 py-4 border border-white/15 focus:border-[#FF4D6A] focus:bg-[#050505] transition-all font-medium placeholder:text-[#94A3B8] text-sm md:text-base"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-[10px] font-mono text-textSecondary/70 uppercase tracking-widest mb-3 transition-colors duration-500">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="john@example.com"
                      className="w-full bg-[#050505]/85 text-white caret-[#FF4D6A] rounded-xl px-5 py-4 border border-white/15 focus:border-[#FF4D6A] focus:bg-[#050505] transition-all font-medium placeholder:text-[#94A3B8] text-sm md:text-base"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-[10px] font-mono text-textSecondary/70 uppercase tracking-widest mb-3 transition-colors duration-500">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    placeholder="Project Inquiry"
                    className="w-full bg-[#050505]/85 text-white caret-[#FF4D6A] rounded-xl px-5 py-4 border border-white/15 focus:border-[#FF4D6A] focus:bg-[#050505] transition-all font-medium placeholder:text-[#94A3B8] text-sm md:text-base"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-[10px] font-mono text-textSecondary/70 uppercase tracking-widest mb-3 transition-colors duration-500">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Tell me about your project..."
                    className="w-full bg-[#050505]/85 text-white caret-[#FF4D6A] rounded-xl px-5 py-4 border border-white/15 focus:border-[#FF4D6A] focus:bg-[#050505] transition-all font-medium placeholder:text-[#94A3B8] resize-none text-sm md:text-base"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting || isSubmitted}
                  className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-primary text-white font-bold rounded-xl hover:bg-primaryHover transition-all disabled:opacity-70 disabled:cursor-not-allowed hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-primary/20 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Sending...
                    </>
                  ) : isSubmitted ? (
                    <>
                      <CheckCircle size={18} />
                      Message Sent!
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      Send Message
                    </>
                  )}
                </button>

                {isSubmitted && (
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center text-primary font-bold text-sm"
                  >
                    Thanks for reaching out! I'll get back to you soon.
                  </motion.p>
                )}

                {submitError && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    role="alert"
                    className="flex flex-col items-center gap-2 text-center text-sm font-medium text-red-400 bg-red-950/30 border border-red-500/30 rounded-xl p-4"
                  >
                    <div className="flex items-center gap-2 font-bold">
                      <AlertCircle size={16} />
                      <span>{submitError}</span>
                    </div>
                    <p className="text-xs text-textSecondary">
                      You can email me directly at{' '}
                      <a
                        href={`mailto:${personalInfo.email}`}
                        className="text-primary underline hover:text-primaryHover"
                      >
                        {personalInfo.email}
                      </a>
                      .
                    </p>
                  </motion.div>
                )}
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
