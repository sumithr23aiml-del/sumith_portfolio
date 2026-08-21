import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const journeySteps = [
  { era: "Phase 01", title: "FOUNDATIONS", desc: "Mastering mathematics, linear algebra, and data structures. Learning to think computationally." },
  { era: "Phase 02", title: "MACHINE LEARNING", desc: "Training classical ML models. Understanding bias-variance tradeoffs, feature engineering, and evaluation." },
  { era: "Phase 03", title: "COMPUTER VISION", desc: "Building real-time inference pipelines. Optimizing CNNs, object detection, and pose estimation on edge devices." },
  { era: "Phase 04", title: "GENERATIVE AI", desc: "Exploring LLMs, embedding spaces, and Retrieval-Augmented Generation to build intelligent context-aware applications." },
  { era: "Phase 05", title: "AI SYSTEMS", desc: "Architecting end-to-end production AI. Orchestrating multi-agent systems, managing data pipelines, and ensuring robust deployment." },
  { era: "Future", title: "WHAT'S NEXT", desc: "Scaling autonomous agents, reducing inference latency, and pushing the boundaries of applied artificial intelligence." }
];

export const Journey: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Progress bar fill
      gsap.fromTo(progressBarRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            end: "bottom 80%",
            scrub: 1
          }
        }
      );

      // Fade in items
      itemsRef.current.forEach((item, _i) => {
        if (!item) return;
        
        const dot = item.querySelector('.journey-dot');
        
        gsap.fromTo(item,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: item,
              start: "top 85%",
            }
          }
        );

        gsap.to(dot, {
          backgroundColor: "#10b981",
          borderColor: "#10b981",
          boxShadow: "0 0 10px rgba(16,185,129,0.4)",
          scrollTrigger: {
            trigger: item,
            start: "top 60%", // When the progress bar reaches it roughly
            toggleActions: "play none none reverse"
          }
        });
      });
      
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="w-full py-32 px-4 md:px-12 bg-[#050505] text-white overflow-hidden border-t border-white/5">
      <div className="w-full max-w-7xl mx-auto">
        
        <header className="mb-24 text-center">
          <h2 className="text-sm uppercase tracking-[0.3em] text-white/50 mb-4">Building in Public</h2>
          <h3 className="font-editorial text-4xl md:text-5xl font-bold">The Engineering Journey</h3>
        </header>

        <div className="relative w-full max-w-5xl mx-auto">
          
          {/* Horizontal Track Background */}
          <div className="absolute top-[24px] left-0 right-0 h-px bg-white/10 hidden md:block"></div>
          
          {/* Active Progress Bar */}
          <div 
            ref={progressBarRef}
            className="absolute top-[24px] left-0 right-0 h-px bg-emerald-500 hidden md:block origin-left z-0"
          ></div>

          {/* Vertical Track Background (Mobile) */}
          <div className="absolute left-[15px] top-0 bottom-0 w-px bg-white/10 md:hidden"></div>

          <div className="flex flex-col md:flex-row justify-between gap-8 md:gap-4 relative z-10">
            {journeySteps.map((step, i) => (
              <div 
                key={i} 
                ref={el => { itemsRef.current[i] = el; }}
                className="flex flex-row md:flex-col items-start md:items-center relative group md:w-1/6"
              >
                {/* Dot */}
                <div className="journey-dot w-3 h-3 md:w-4 md:h-4 rounded-full border-2 border-white/30 bg-[#050505] z-10 transition-colors duration-500 mt-2 md:mt-0 flex-shrink-0"></div>
                
                {/* Content */}
                <div className="ml-6 md:ml-0 md:mt-8 md:text-center">
                  <span className="font-modern text-[10px] uppercase tracking-widest text-emerald-500/70 mb-2 block">{step.era}</span>
                  <h4 className="font-modern text-sm md:text-xs font-bold tracking-widest text-white/90 mb-2 group-hover:text-emerald-400 transition-colors">{step.title}</h4>
                  <p className="font-modern text-xs text-white/50 leading-relaxed md:px-2">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
