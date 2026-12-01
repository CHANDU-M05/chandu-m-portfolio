import { useEffect, useState } from 'react';

const AnimatedBackground = () => {
  const [theme, setTheme] = useState(
    () => document.documentElement.getAttribute('data-theme-color') || 'dark'
  );

  useEffect(() => {
    // Detect theme change from document element attributes
    const observer = new MutationObserver(() => {
      const currentTheme = document.documentElement.getAttribute('data-theme-color') || 'dark';
      setTheme(currentTheme);
    });
    observer.observe(document.documentElement, { attributes: true });

    return () => observer.disconnect();
  }, []);

  const isLight = theme === 'light';

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
      {/* Background Video with Saturation and Contrast Boosts */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        className="w-full h-full object-cover transition-opacity duration-1000 filter saturate-[1.15] contrast-[1.1] brightness-[0.9]"
        src="/assets/background.mp4"
      />
      
      {/* Dynamic Theme Overlay */}
      <div 
        className={`absolute inset-0 transition-colors duration-500 ${
          isLight 
            ? 'bg-white/70 backdrop-blur-[0.5px]' 
            : 'bg-black/55 backdrop-blur-[0.5px]'
        }`} 
      />

      {/* Cybernetic Dotted Mesh and Scanline Overlay (Upscaling Illusion Mask) */}
      <div 
        className="absolute inset-0 opacity-[0.14] pointer-events-none"
        style={{
          backgroundImage: `
            radial-gradient(circle, var(--accent-color) 0.6px, transparent 0.6px),
            linear-gradient(rgba(0, 0, 0, 0) 50%, rgba(0, 0, 0, 0.3) 50%)
          `,
          backgroundSize: '4px 4px, 100% 4px',
        }}
      />
    </div>
  );
};

export default AnimatedBackground;
