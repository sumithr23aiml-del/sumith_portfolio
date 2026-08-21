import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const certifications = [
  {
    id: "01",
    title: "Machine Learning for Production",
    provider: "DEEPLEARNING.AI",
    description: "Completed practical learning in deploying, managing, and maintaining machine learning systems for real-world production environments."
  },
  {
    id: "02",
    title: "AI Prompting for Everyone",
    provider: "DEEPLEARNING.AI",
    description: "Developed practical understanding of prompt engineering and effective interaction with generative AI systems."
  },
  {
    id: "03",
    title: "LLM Course",
    provider: "HUGGING FACE",
    description: "Learned the fundamentals of Large Language Models, transformers, modern NLP workflows, and working with open-source AI models."
  },
  {
    id: "04",
    title: "SQL Certification",
    provider: "HACKERRANK",
    description: "Demonstrated SQL knowledge including querying, filtering, joins, aggregation, and database problem-solving."
  }
];

export const Certifications: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const leetcodeRef = useRef<HTMLDivElement>(null);
  const certsRef = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Animate Section Header
      gsap.fromTo(headerRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          }
        }
      );

      // Animate LeetCode Card
      gsap.fromTo(leetcodeRef.current,
        { opacity: 0, scale: 0.95, y: 30 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: leetcodeRef.current,
            start: "top 85%",
          }
        }
      );

      // Animate Certification Cards with Stagger
      certsRef.current.forEach((cert, i) => {
        if (!cert) return;
        gsap.fromTo(cert,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: cert,
              start: "top 85%",
            }
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="w-full py-32 px-4 md:px-12 bg-[#050505] text-white">
      <div className="w-full max-w-7xl mx-auto">
        
        {/* Header */}
        <header ref={headerRef} className="mb-24 text-center md:text-left border-b border-white/20 pb-8 flex justify-between items-end">
          <div>
            <h2 className="text-sm uppercase tracking-[0.3em] text-white/50 mb-4 flex items-center justify-center md:justify-start gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-white/50"></div>
              CREDENTIALS & ACHIEVEMENTS
            </h2>
            <h3 className="font-editorial text-5xl md:text-7xl font-bold">
              Certifications <br className="hidden md:block"/>
              & <span className="text-emerald-500/90 italic pr-2">Badges</span>
            </h3>
          </div>
        </header>

        <div className="flex flex-col space-y-8 md:space-y-16">
          
          {/* Top Area - LeetCode Achievement */}
          <div 
            ref={leetcodeRef}
            className="group relative w-full bg-[#0a0a0a] border border-white/10 rounded-2xl p-8 md:p-16 flex flex-col items-center justify-center text-center overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:border-white/20 hover:shadow-[0_0_20px_rgba(16,185,129,0.05)] cursor-default"
          >
            {/* Subtle glow effect in the background */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-[radial-gradient(ellipse_at_center,_rgba(16,185,129,0.03)_0%,_transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
            
            <div className="relative z-10 flex flex-col items-center">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]"></div>
                <h4 className="text-xs font-modern uppercase tracking-[0.3em] text-white/40 group-hover:text-emerald-500/70 transition-colors duration-500">
                  LEETCODE ACHIEVEMENT
                </h4>
              </div>
              
              <div className="font-editorial text-[clamp(4rem,10vw,8rem)] leading-none font-black text-white group-hover:text-emerald-50 transition-colors duration-500 tracking-tighter mb-4">
                270+
              </div>
              
              <div className="font-editorial text-2xl md:text-4xl text-emerald-400/90 italic mb-8">
                Problems Solved
              </div>
              
              <div className="flex flex-wrap justify-center gap-3 md:gap-4 font-modern text-[10px] md:text-xs uppercase tracking-widest text-white/50 group-hover:text-white/70 transition-colors duration-500">
                <span>Data Structures</span>
                <span className="text-white/20">·</span>
                <span>Algorithms</span>
                <span className="text-white/20">·</span>
                <span>Graphs</span>
                <span className="text-white/20">·</span>
                <span>Dynamic Programming</span>
              </div>
            </div>
          </div>

          {/* Bottom Area - Certification Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {certifications.map((cert, i) => (
              <div 
                key={cert.id}
                ref={el => { certsRef.current[i] = el; }}
                className="group flex flex-col justify-between bg-[#080808] border border-white/5 p-8 md:p-10 rounded-2xl transition-all duration-500 hover:-translate-y-1 hover:border-emerald-500/20 hover:bg-[#0a0a0a] hover:shadow-[0_0_15px_rgba(16,185,129,0.05)] cursor-default h-full"
              >
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <span className="font-modern font-black text-3xl md:text-4xl text-white/10 group-hover:text-emerald-500/30 transition-colors duration-500">
                      {cert.id}
                    </span>
                    <svg className="w-5 h-5 text-white/10 group-hover:text-emerald-500/50 transition-colors duration-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                  </div>
                  
                  <h4 className="font-editorial text-2xl md:text-3xl font-bold text-white/90 group-hover:text-white transition-colors duration-300 mb-4">
                    {cert.title}
                  </h4>
                  
                  <p className="font-modern text-sm text-white/50 leading-relaxed mb-8">
                    {cert.description}
                  </p>
                </div>
                
                <div className="mt-auto pt-6 border-t border-white/5 group-hover:border-white/10 transition-colors duration-500">
                  <p className="font-modern text-xs uppercase tracking-[0.2em] text-emerald-500/60 group-hover:text-emerald-400 transition-colors duration-500">
                    {cert.provider}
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
