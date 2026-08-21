import React, { useRef, useLayoutEffect, useMemo } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface TearTransitionProps {
  frontContent: React.ReactNode;
  children: React.ReactNode; // The content to reveal (Earth etc.)
}

export const TearTransition: React.FC<TearTransitionProps> = ({ frontContent, children }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const topHalfRef = useRef<HTMLDivElement>(null);
  const bottomHalfRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=100%', // Reduced scroll distance so next section appears immediately
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        }
      });

      // Tear animation
      tl.to(topHalfRef.current, {
        yPercent: -100,
        ease: 'power2.inOut',
        duration: 1
      }, 0)
      .to(bottomHalfRef.current, {
        yPercent: 100,
        ease: 'power2.inOut',
        duration: 1
      }, 0)
      // The revealed content starts fully visible and scaled, no fade in
      .fromTo(contentRef.current, {
        scale: 1,
        opacity: 1
      }, {
        scale: 1,
        opacity: 1,
        duration: 1
      }, 0);
      
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Generate a jagged polygon for the tear
  // This creates a paper tear effect across the middle
  const { topClipPath, bottomClipPath } = useMemo(() => {
    const segments = 40;
    const boundaryPoints = [];
    
    for (let i = 0; i <= segments; i++) {
      const x = (i / segments) * 100;
      // Random variance to make it look like torn paper
      const y = 50 + (Math.sin(i * 1.5) * 2) + (Math.random() * 4 - 2); 
      boundaryPoints.push({ x, y });
    }

    const topPoints = ['100% 0%', '0% 0%', '0% 50%'];
    // Add a tiny overlap to prevent 1px aliasing gaps
    boundaryPoints.forEach(p => topPoints.push(`${p.x}% ${p.y + 0.2}%`));
    topPoints.push('100% 50%');

    const bottomPoints = ['0% 100%', '100% 100%', '100% 50%'];
    // For bottom, go right to left to complete polygon properly
    [...boundaryPoints].reverse().forEach(p => bottomPoints.push(`${p.x}% ${p.y - 0.2}%`));
    bottomPoints.push('0% 50%');

    return {
      topClipPath: `polygon(${topPoints.join(', ')})`,
      bottomClipPath: `polygon(${bottomPoints.join(', ')})`
    };
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-screen overflow-hidden bg-transparent">
      
      {/* The Revealed Content (Transparent window) */}
      <div ref={contentRef} className="absolute inset-0 w-full h-full">
        {children}
      </div>

      {/* The Top Half of Newspaper */}
      <div 
        ref={topHalfRef} 
        className="absolute inset-0 w-full h-full z-10 drop-shadow-2xl bg-newspaper-bg"
        style={{ clipPath: topClipPath }}
      >
        <div className="absolute inset-0 w-full h-full pointer-events-none">
          {frontContent}
        </div>
      </div>

      {/* The Bottom Half of Newspaper */}
      <div 
        ref={bottomHalfRef} 
        className="absolute inset-0 w-full h-full z-10 drop-shadow-2xl bg-newspaper-bg"
        style={{ clipPath: bottomClipPath }}
      >
        <div className="absolute inset-0 w-full h-full pointer-events-none">
          {frontContent}
        </div>
      </div>
      
    </div>
  );
};
