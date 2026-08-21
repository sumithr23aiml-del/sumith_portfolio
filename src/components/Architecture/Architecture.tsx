import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const nodes = [
  { id: "01", title: "User / Client", desc: "Interface & Query Input" },
  { id: "02", title: "API Gateway", desc: "Auth, Rate Limiting, Routing" },
  { id: "03", title: "AI Orchestration", desc: "Agent Logic & Tool Calling" },
  { id: "04", title: "Vector DB (RAG)", desc: "Semantic Search & Retrieval" },
  { id: "05", title: "LLM / ML Model", desc: "Inference & Generation" },
  { id: "06", title: "Monitoring", desc: "Observability & Tracing" }
];

export const Architecture: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const nodesRef = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Reveal nodes sequentially
      nodesRef.current.forEach((node, i) => {
        if (!node) return;
        gsap.fromTo(node,
          { opacity: 0, y: 30, scale: 0.9 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            ease: "back.out(1.2)",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 60%",
            },
            delay: i * 0.15
          }
        );
      });

      // Animate dashed lines (using CSS class animation instead of complex SVG for reliability)
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="w-full py-32 px-4 md:px-12 bg-[#050505] text-white border-t border-white/5 overflow-hidden">
      <div className="w-full max-w-7xl mx-auto flex flex-col items-center">
        
        <header className="mb-20 text-center">
          <h2 className="text-sm uppercase tracking-[0.3em] text-white/50 mb-4">Systems Architecture</h2>
          <h3 className="font-editorial text-4xl md:text-5xl font-bold">Standard Production Flow</h3>
        </header>

        {/* Architecture Flowchart Diagram */}
        <div className="relative w-full flex flex-col md:flex-row flex-wrap justify-center items-center gap-6 md:gap-10">
          
          {nodes.map((node, i) => (
            <React.Fragment key={node.id}>
              {/* Node Card */}
              <div 
                ref={el => { nodesRef.current[i] = el; }}
                className="relative z-10 w-full md:w-48 bg-[#0a0a0a] border border-white/10 p-6 flex flex-col items-center text-center rounded-xl shadow-lg hover:border-emerald-500/40 transition-colors duration-500 group"
              >
                <span className="absolute -top-3 bg-[#050505] px-2 font-modern text-xs font-bold tracking-widest text-emerald-500/80">
                  {node.id}
                </span>
                <h4 className="font-editorial text-xl font-bold mb-2 group-hover:text-emerald-400 transition-colors">{node.title}</h4>
                <p className="font-modern text-xs text-white/50 uppercase tracking-widest">{node.desc}</p>
              </div>

              {/* Connector (Hide on last item) */}
              {i < nodes.length - 1 && (
                <div className="flex flex-col md:flex-row items-center justify-center opacity-50">
                  {/* Vertical line for mobile */}
                  <div className="md:hidden h-8 w-px bg-gradient-to-b from-white/30 to-emerald-500/50 dashed-line-v"></div>
                  {/* Horizontal line for desktop */}
                  <div className="hidden md:block w-8 h-px bg-gradient-to-r from-white/30 to-emerald-500/50 dashed-line-h"></div>
                </div>
              )}
            </React.Fragment>
          ))}
          
        </div>

      </div>

      <style>{`
        .dashed-line-v {
          background-image: linear-gradient(to bottom, rgba(255,255,255,0.4) 50%, transparent 50%);
          background-size: 1px 10px;
          background-color: transparent;
        }
        .dashed-line-h {
          background-image: linear-gradient(to right, rgba(255,255,255,0.4) 50%, transparent 50%);
          background-size: 10px 1px;
          background-color: transparent;
        }
      `}</style>
    </section>
  );
};
