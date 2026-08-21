import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const experiments = [
  {
    id: "EXP_01",
    title: "Multi-Agent Research Proto",
    status: "IN PROGRESS",
    desc: "Testing LangGraph for orchestrating specialized research agents capable of web scraping and synthesis.",
    tech: ["LangGraph", "OpenAI", "Python"]
  },
  {
    id: "EXP_02",
    title: "Edge YOLO Optimization",
    status: "COMPLETED",
    desc: "Quantizing YOLOv8 models using TensorRT to achieve 60+ FPS inference on embedded devices.",
    tech: ["TensorRT", "C++", "CUDA"]
  },
  {
    id: "EXP_03",
    title: "Local RAG Pipeline",
    status: "ACTIVE",
    desc: "Building a fully local RAG setup using Ollama and Qdrant to ensure data privacy for document querying.",
    tech: ["Ollama", "Qdrant", "LlamaIndex"]
  },
  {
    id: "EXP_04",
    title: "Vision-Language Grounding",
    status: "CONCEPT",
    desc: "Exploring zero-shot object grounding using CLIP to map text descriptions to spatial coordinates in images.",
    tech: ["CLIP", "PyTorch", "Transformers"]
  }
];

export const Lab: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card, i) => {
        if (!card) return;
        gsap.fromTo(card,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
            },
            delay: i * 0.1
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="w-full py-32 px-4 md:px-12 bg-[#050505] text-white border-t border-white/5">
      <div className="w-full max-w-7xl mx-auto">
        
        <header className="mb-16 flex flex-col md:flex-row justify-between items-start md:items-end border-b border-white/10 pb-8 gap-4">
          <div>
            <h2 className="text-sm uppercase tracking-[0.3em] text-white/50 mb-4">Technical Playground</h2>
            <h3 className="font-editorial text-4xl md:text-5xl font-bold">The AI Lab</h3>
          </div>
          <p className="font-modern text-xs uppercase tracking-widest text-emerald-500/70 max-w-xs md:text-right">
            Ongoing experiments, prototypes, and open-source explorations outside of main production systems.
          </p>
        </header>

        {/* Lab Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {experiments.map((exp, index) => (
            <div 
              key={exp.id}
              ref={el => { cardsRef.current[index] = el; }}
              data-cursor="VIEW LOG ↗"
              className="bg-[#0a0a0a] border border-white/10 p-6 md:p-8 rounded-xl hover:border-white/20 transition-all duration-300 group cursor-pointer"
            >
              <div className="flex justify-between items-start mb-6">
                <span className="font-modern text-xs font-bold tracking-widest text-emerald-500/80">
                  {exp.id}
                </span>
                <span className={`font-modern text-[10px] uppercase tracking-widest px-2 py-1 rounded-sm border ${exp.status === 'IN PROGRESS' ? 'border-amber-500/30 text-amber-500/80 bg-amber-500/10' : exp.status === 'ACTIVE' ? 'border-emerald-500/30 text-emerald-500/80 bg-emerald-500/10' : 'border-white/10 text-white/50'}`}>
                  {exp.status}
                </span>
              </div>
              
              <h4 className="font-editorial text-2xl font-bold mb-3 group-hover:text-emerald-400 transition-colors">{exp.title}</h4>
              <p className="font-modern text-sm text-white/60 leading-relaxed mb-8">{exp.desc}</p>
              
              <div className="flex flex-wrap gap-2">
                {exp.tech.map((t, i) => (
                  <span key={i} className="font-modern text-[10px] uppercase tracking-widest text-white/40 bg-white/5 px-2 py-1 rounded">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
