import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  { id: "01", title: "UNDERSTAND THE PROBLEM", desc: "Define the objective, constraints, and success metrics before writing a single line of code." },
  { id: "02", title: "EXPLORE THE DATA", desc: "Analyze data distributions, handle missing values, and understand the biases within the dataset." },
  { id: "03", title: "BUILD THE BASELINE", desc: "Implement a simple deterministic or heuristic-based model to set a performance floor." },
  { id: "04", title: "EXPERIMENT & ITERATE", desc: "Train complex models, optimize hyperparameters, and track experiments rigorously." },
  { id: "05", title: "EVALUATE", desc: "Test against holdout sets and edge cases. Optimize for the complete product experience, not just accuracy." },
  { id: "06", title: "DEPLOY", desc: "Containerize the model, build scalable API endpoints, and optimize inference latency." },
  { id: "07", title: "MONITOR & IMPROVE", desc: "Track data drift, log edge cases, and continuously retrain the system in production." }
];

export const Workflow: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);
  const lineRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      
      // Animate the progress line filling up
      gsap.fromTo(lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
            end: "bottom 80%",
            scrub: 1
          }
        }
      );

      // Reveal each step
      itemsRef.current.forEach((item) => {
        if (!item) return;
        
        // The dot and text
        const dot = item.querySelector('.workflow-dot');
        const content = item.querySelector('.workflow-content');

        gsap.fromTo(dot, 
          { backgroundColor: "#1a1a1a", borderColor: "#333", scale: 0.8 },
          {
            backgroundColor: "#10b981", 
            borderColor: "#10b981",
            scale: 1,
            boxShadow: "0 0 15px rgba(16,185,129,0.5)",
            duration: 0.5,
            scrollTrigger: {
              trigger: item,
              start: "top 70%",
              toggleActions: "play none none reverse"
            }
          }
        );

        gsap.fromTo(content,
          { opacity: 0, x: -20 },
          {
            opacity: 1,
            x: 0,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: {
              trigger: item,
              start: "top 70%",
              toggleActions: "play none none reverse"
            }
          }
        );
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="w-full py-32 px-4 md:px-12 bg-[#050505] text-white overflow-hidden">
      <div className="w-full max-w-5xl mx-auto flex flex-col md:flex-row gap-16">
        
        <div className="w-full md:w-1/3">
          <h2 className="text-sm uppercase tracking-[0.3em] text-white/50 mb-4">Methodology</h2>
          <h3 className="font-editorial text-4xl md:text-5xl font-bold leading-tight sticky top-32">
            How I Build <br />AI Systems
          </h3>
        </div>

        <div className="w-full md:w-2/3 relative pl-4 md:pl-8">
          
          {/* Background Line */}
          <div className="absolute left-[15px] md:left-[31px] top-4 bottom-4 w-px bg-white/10 z-0"></div>
          
          {/* Animated Fill Line */}
          <div 
            ref={lineRef}
            className="absolute left-[15px] md:left-[31px] top-4 bottom-4 w-px bg-emerald-500 z-0 origin-top"
          ></div>

          <div className="flex flex-col space-y-16 relative z-10">
            {steps.map((step, i) => (
              <div 
                key={i} 
                ref={el => { itemsRef.current[i] = el; }}
                className="flex items-start gap-8 md:gap-12 group"
              >
                {/* Dot Indicator */}
                <div className="workflow-dot w-4 h-4 rounded-full border-2 border-white/20 bg-[#050505] mt-1.5 relative z-10 transition-colors duration-300 flex-shrink-0"></div>
                
                {/* Content */}
                <div className="workflow-content flex flex-col">
                  <div className="flex items-baseline gap-4 mb-2">
                    <span className="font-modern text-sm md:text-base font-black text-emerald-500/80">{step.id}</span>
                    <h4 className="font-editorial text-xl md:text-2xl font-bold text-white/90 tracking-wide">{step.title}</h4>
                  </div>
                  <p className="font-modern text-white/60 text-sm md:text-base leading-relaxed max-w-lg">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};
