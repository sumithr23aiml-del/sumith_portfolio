import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const terms = ["DATA", "MODELS", "APIS", "INFRASTRUCTURE", "EVALUATION"];

export const SystemThinking: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Animate the entire equation block
      gsap.fromTo(containerRef.current,
        { opacity: 0, scale: 0.95, y: 50 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1.5,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          }
        }
      );
      
      // Animate the "+" and "=" signs specifically for a pulse effect
      gsap.to('.math-operator', {
        opacity: 0.3,
        duration: 1.5,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut"
      });
      
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="w-full py-32 px-4 md:px-12 bg-[#050505] text-white border-t border-white/10 flex items-center justify-center overflow-hidden">
      <div className="w-full max-w-7xl mx-auto flex flex-col items-center">
        
        <header className="mb-16 text-center">
          <h2 className="text-xs uppercase tracking-[0.4em] text-white/40 mb-4">Core Philosophy</h2>
          <h3 className="font-editorial text-2xl md:text-4xl text-white/80">A model alone is not a product.</h3>
        </header>

        <div ref={containerRef} className="w-full bg-[#0a0a0a] border border-white/10 rounded-2xl p-8 md:p-16 flex flex-col md:flex-row flex-wrap items-center justify-center gap-4 md:gap-6 shadow-2xl">
          {terms.map((term, i) => (
            <React.Fragment key={i}>
              <div className="px-6 py-4 bg-black border border-white/10 rounded-lg shadow-inner group transition-all duration-500 hover:border-emerald-500/50 hover:bg-emerald-500/5">
                <span className="font-modern text-sm md:text-xl font-bold tracking-[0.2em] group-hover:text-emerald-400 transition-colors duration-500 text-white/90">
                  {term}
                </span>
              </div>
              {i < terms.length - 1 && (
                <span className="math-operator text-2xl md:text-3xl text-emerald-500/80 font-light">+</span>
              )}
            </React.Fragment>
          ))}
          
          <span className="math-operator text-3xl md:text-4xl text-emerald-500/80 font-light mx-4 my-4 md:my-0">=</span>
          
          <div className="px-8 py-5 bg-emerald-500/10 border border-emerald-500/30 rounded-lg shadow-[0_0_30px_rgba(16,185,129,0.15)] mt-4 md:mt-0 transition-transform duration-500 hover:scale-105">
            <span className="font-modern text-lg md:text-2xl font-black tracking-[0.1em] text-emerald-400">
              PRODUCTION SYSTEM
            </span>
          </div>
        </div>
        
      </div>
    </section>
  );
};
