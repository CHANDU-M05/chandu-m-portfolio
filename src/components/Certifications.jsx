import { useRef, useState, useEffect } from 'react';
import { useMotionValue, useSpring, motion, animate } from 'framer-motion';
import { ExternalLink, Award } from 'lucide-react';
import { certificationsData } from '../data/portfolioData';
import ContrastButton from './ContrastButton';

const Certifications = () => {
  const carouselRef = useRef(null);
  const [scrollWidthHalf, setScrollWidthHalf] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [flippedIndex, setFlippedIndex] = useState(null);
  const [isLightMode, setIsLightMode] = useState(
    () => (document.documentElement.getAttribute('data-theme-color') || 'dark') === 'light'
  );

  const x = useMotionValue(0);
  const springX = useSpring(x, {
    stiffness: 60,
    damping: 20,
    mass: 0.8,
  });

  const duplicatedCertifications = [...certificationsData, ...certificationsData];

  useEffect(() => {
    // Detect theme change from document element attributes
    const observer = new MutationObserver(() => {
      const currentTheme = document.documentElement.getAttribute('data-theme-color') || 'dark';
      setIsLightMode(currentTheme === 'light');
    });

    observer.observe(document.documentElement, { attributes: true });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const updateWidth = () => {
      if (carouselRef.current) {
        setScrollWidthHalf(carouselRef.current.scrollWidth / 2);
      }
    };
    updateWidth();
    const timer = setTimeout(updateWidth, 200);
    window.addEventListener('resize', updateWidth);
    return () => {
      window.removeEventListener('resize', updateWidth);
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (scrollWidthHalf === 0 || isDragging) return;

    let frameId;
    const stepLoop = () => {
      const speed = isHovered ? 0.3 : 1.8;
      let nextX = x.get() - speed;

      if (Math.abs(nextX) >= scrollWidthHalf) {
        x.jump(0);
      } else {
        x.set(nextX);
      }
      frameId = requestAnimationFrame(stepLoop);
    };
    frameId = requestAnimationFrame(stepLoop);
    return () => cancelAnimationFrame(frameId);
  }, [scrollWidthHalf, isHovered, isDragging, x]);

  const handleArrowScroll = (direction) => {
    if (scrollWidthHalf === 0) return;
    setIsDragging(true);
    let targetX = x.get() + (direction === 'next' ? -340 : 340);

    if (targetX > 0) {
      targetX = -scrollWidthHalf + 340;
    } else if (Math.abs(targetX) >= scrollWidthHalf) {
      targetX = 0;
    }

    animate(x, targetX, {
      type: 'spring',
      stiffness: 80,
      damping: 18,
      onComplete: () => {
        setTimeout(() => setIsDragging(false), 1500);
      },
    });
  };

  return (
        <section id="certifications" className="bg-bgPrimary py-32 px-6 md:px-12 w-full relative overflow-hidden border-t border-borderSubtle transition-colors duration-500">
      {/* Secure Vault Diagonal Stripes Background */}
      <div className="absolute inset-0 z-0 opacity-100" style={{ backgroundImage: "repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(217,4,41,0.15) 10px, rgba(217,4,41,0.15) 20px)" }}></div>
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(5,5,5,0.8)_80%)] pointer-events-none"></div>
      <div className="absolute bottom-0 left-1/4 w-[600px] h-[400px] bg-primary rounded-full mix-blend-screen filter blur-[180px] opacity-15 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative w-full">
        {/* Section Header */}
        <div className="mb-14 flex justify-between items-end relative w-full z-20 flex-shrink-0">
          <div className="relative max-w-xl">
            <div className="inline-block border border-borderSubtle rounded-full px-4 py-1.5 text-xs font-bold text-textSecondary mb-6 shadow-sm backdrop-blur-md bg-bgSurface/50 uppercase tracking-widest relative z-10 transition-colors duration-500">
              System Badges
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-black text-textPrimary tracking-tighter leading-[1.05] relative z-10 transition-colors duration-500">
              Professional Credentials
              <svg
                className="absolute -bottom-2 left-0 w-36 h-2 text-primary/40"
                viewBox="0 0 100 10"
                preserveAspectRatio="none"
              >
                <path
                  d="M0,5 Q50,10 100,5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </h2>
          </div>

          {/* Navigation Arrows */}
          <div className="flex gap-3 mb-1">
            <button
              onClick={() => handleArrowScroll('prev')}
              className="p-4 rounded-full border border-borderSubtle text-textPrimary bg-bgSurface hover:border-primary hover:bg-primary hover:text-white hover:scale-105 active:scale-95 shadow-sm transition-all duration-300 flex items-center justify-center cursor-pointer"
              aria-label="Scroll Left"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={() => handleArrowScroll('next')}
              className="p-4 rounded-full border border-borderSubtle text-textPrimary bg-bgSurface hover:border-primary hover:bg-primary hover:text-white hover:scale-105 active:scale-95 shadow-sm transition-all duration-300 flex items-center justify-center cursor-pointer"
              aria-label="Scroll Right"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Carousel Area */}
        <div
          className="relative w-full py-8 overflow-visible cursor-grab active:cursor-grabbing"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Decorative background horizontal dotted line */}
          <svg className="absolute top-[40px] left-0 w-full h-4 pointer-events-none z-0 hidden md:block" fill="none">
            <motion.path
              d="M -50,8 Q 200,16 450,4 Q 700,-4 950,8 Q 1200,16 1450,4 Q 1700,-4 1950,8 Q 2200,16 2450,4 Q 2700,-4 2950,8 Q 3200,16 3450,4 Q 3700,-4 3950,8 Q 4200,16 4450,4 Q 4700,-4 4950,8 Q 5200,16 5450,4 Q 5700,-4 5950,8 L 20000,8"
              stroke="var(--border-color)"
              strokeWidth="2"
              strokeDasharray="6 8"
              className="transition-colors duration-500"
              style={{ x: springX }}
            />
          </svg>

          {/* Cards Track */}
          <motion.div
            ref={carouselRef}
            style={{ x: springX }}
            className="flex gap-6 w-max pl-2 select-none"
          >
            {duplicatedCertifications.map((cert, index) => {
              const serialNum = (index % certificationsData.length) + 1;
              const formattedSerial = serialNum < 10 ? `0${serialNum}` : serialNum;
              const isFlipped = flippedIndex === index;

              return (
                <div
                  key={index}
                  tabIndex={0}
                  role="button"
                  aria-pressed={isFlipped}
                  aria-label={`${cert.title} issued by ${cert.issuer}`}
                  onClick={() => setFlippedIndex(isFlipped ? null : index)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setFlippedIndex(isFlipped ? null : index);
                    }
                  }}
                  className="group w-[265px] sm:w-[290px] h-[220px] flex-shrink-0 [perspective:1000px] cursor-pointer rounded-3xl"
                >
                  <div
                    className={`relative w-full h-full duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] group-focus-within:[transform:rotateY(180deg)] ${
                      isFlipped ? '[transform:rotateY(180deg)]' : ''
                    }`}
                  >
                    {/* Front Face */}
                    <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] bg-bgSurface border border-borderSubtle rounded-3xl p-8 flex flex-col justify-between shadow-xl transition-colors duration-500" style={{ backfaceVisibility: 'hidden' }}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-[10px] uppercase tracking-wider font-extrabold text-[#FF4D6A]">
                          {cert.cat}
                        </span>
                        <span className="text-xs font-bold font-serif italic text-textSecondary/70 transition-colors duration-500">
                          {formattedSerial}
                        </span>
                      </div>
                      <h3 className="text-sm sm:text-base font-black text-textPrimary tracking-tight mb-1 group-hover:text-[#FF4D6A] transition-colors duration-300 leading-snug line-clamp-2">
                        {cert.title}
                      </h3>
                      <div className="border-t border-borderSubtle pt-3 mt-3 transition-colors duration-500">
                        <span className="text-textSecondary/70 text-xs font-mono font-bold tracking-widest uppercase transition-colors duration-500">
                          Issued System Node
                        </span>
                        <p className="text-textSecondary font-medium text-sm transition-colors duration-500">
                          {cert.issuer}
                        </p>
                      </div>
                    </div>

                    {/* Back Face */}
                    <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)] bg-gradient-to-br from-bgSurface to-bgPrimary border border-borderSubtle rounded-[2rem] p-5 flex flex-col justify-between shadow-[0_20px_45px_rgba(0,0,0,0.05)] dark:shadow-[0_20px_45px_rgba(0,0,0,0.3)] text-textPrimary transition-colors duration-500">
                      <div className="flex justify-between items-start">
                        <div className="w-10 h-10 rounded-full bg-textPrimary/5 flex items-center justify-center border border-borderSubtle group-hover:bg-primary group-hover:border-primary group-hover:text-white transition-colors duration-300">
                          <Award size={18} className="text-textSecondary group-hover:text-white transition-colors duration-500" />
                        </div>
                        <span className="text-[10px] tracking-widest font-mono text-textSecondary/70 font-bold uppercase transition-colors duration-500">
                          Secured Node
                        </span>
                      </div>

                      <div className="my-auto text-center px-2 flex flex-col items-center">
                        <p className="text-[10px] text-textSecondary/70 font-mono mb-1 uppercase tracking-wider transition-colors duration-500">
                          Verification Object
                        </p>
                        <h4 className="text-xs text-textPrimary font-medium line-clamp-2 mb-4 transition-colors duration-500">
                          {cert.title}
                        </h4>
                        
                        {cert.pdf ? (
                          <ContrastButton
                            href={cert.pdf}
                            target="_blank"
                            rel="noopener noreferrer"
                            theme={isLightMode ? 'light' : 'dark'}
                            icon={<ExternalLink size={12} />}
                            onClick={(e) => e.stopPropagation()}
                          >
                            View PDF Certificate
                          </ContrastButton>
                        ) : (
                          <span className="text-[11px] font-mono uppercase tracking-widest text-[#FF4D6A] font-bold">
                            Verified Credential
                          </span>
                        )}
                      </div>

                      <div className="flex justify-between items-center text-[10px] font-mono text-textSecondary/70 border-t border-borderSubtle pt-2 transition-colors duration-500">
                        <span>SYS ID: #{formattedSerial}</span>
                        <span className="text-[#FF4D6A] font-bold">VERIFIED</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* Carousel Bottom Label */}
        <div className="text-center mt-12 relative">
          <div className="font-['Caveat',cursive] text-2xl text-primary inline-block transform rotate-1">
            Hover a card to flip and verify • Total of {certificationsData.length} certificates running.
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
