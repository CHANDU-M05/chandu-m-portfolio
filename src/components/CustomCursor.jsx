import { useEffect, useRef } from 'react';

const CustomCursor = () => {
  const innerRef = useRef(null);
  const outerRef = useRef(null);

  useEffect(() => {
    const inner = innerRef.current;
    const outer = outerRef.current;
    if (!inner || !outer || window.innerWidth <= 768) return;

    let mouseX = 0;
    let mouseY = 0;
    let outerX = 0;
    let outerY = 0;

    // Track mouse position
    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      // Update inner dot immediately (no delay)
      inner.style.left = `${mouseX}px`;
      inner.style.top = `${mouseY}px`;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Smooth animation loop for outer lagging ring
    let frameId;
    const animateOuter = () => {
      // Lerp for outer ring lag follow effect
      outerX += (mouseX - outerX) * 0.18;
      outerY += (mouseY - outerY) * 0.18;

      outer.style.left = `${outerX}px`;
      outer.style.top = `${outerY}px`;

      frameId = requestAnimationFrame(animateOuter);
    };

    frameId = requestAnimationFrame(animateOuter);

    // Event delegation for hover states
    const handleMouseOver = (e) => {
      const target = e.target;
      if (!target) return;

      // Check for project cards
      if (target.closest('.project-card')) {
        inner.classList.add('project-hover');
        outer.classList.add('project-hover');
        inner.classList.remove('hover');
        outer.classList.remove('hover');
        return;
      }

      // Check for general interactive elements
      if (
        target.closest(
          'a, button, .nav-cta, .btn-primary, .btn-secondary, .tech-chip, .cert-pill, .ttt-cell, .ttt-reset, [role="button"]'
        )
      ) {
        inner.classList.add('hover');
        outer.classList.add('hover');
        inner.classList.remove('project-hover');
        outer.classList.remove('project-hover');
      }
    };

    const handleMouseOut = (e) => {
      const target = e.target;
      if (!target) return;

      const related = e.relatedTarget;
      
      // If leaving project card
      if (target.closest('.project-card') && (!related || !related.closest('.project-card'))) {
        inner.classList.remove('project-hover');
        outer.classList.remove('project-hover');
      }

      // If leaving general interactive element
      if (
        target.closest(
          'a, button, .nav-cta, .btn-primary, .btn-secondary, .tech-chip, .cert-pill, .ttt-cell, .ttt-reset, [role="button"]'
        ) &&
        (!related ||
          !related.closest(
            'a, button, .nav-cta, .btn-primary, .btn-secondary, .tech-chip, .cert-pill, .ttt-cell, .ttt-reset, [role="button"]'
          ))
      ) {
        inner.classList.remove('hover');
        outer.classList.remove('hover');
      }
    };

    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(frameId);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
    };
  }, []);

  return (
    <>
      <div id="cursorDotInner" ref={innerRef} className="pointer-events-none" />
      <div id="cursorDotOuter" ref={outerRef} className="pointer-events-none" />
    </>
  );
};

export default CustomCursor;
