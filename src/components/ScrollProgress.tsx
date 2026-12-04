import React, { useEffect, useState } from 'react';

/**
 * ScrollProgress: A thin, fixed progress indicator at the top of the viewport
 * to visualize reading progress as the user moves through the site.
 */
export const ScrollProgress: React.FC = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let ticking = false;

    const updateScrollProgress = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        const scrolled = Math.min(Math.max((scrollY / docHeight) * 100, 0), 100);
        setProgress(scrolled);
      } else {
        setProgress(0);
      }
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollProgress);
        ticking = true;
      }
    };

    // Calculate initial progress
    updateScrollProgress();

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <div
      role="progressbar"
      aria-label="Page reading progress"
      aria-valuenow={Math.round(progress)}
      aria-valuemin={0}
      aria-valuemax={100}
      className="fixed top-0 left-0 right-0 h-[3px] z-50 pointer-events-none bg-black/5 dark:bg-white/5"
    >
      <div
        className="h-full bg-gradient-to-r from-[#00E5B3] via-blue-500 to-[#00E5B3] shadow-[0_0_10px_rgba(0,229,179,0.6)] transition-[width] duration-75 ease-out will-change-[width]"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
};
