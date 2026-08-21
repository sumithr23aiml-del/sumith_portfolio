import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const principles = [
  {
    num: "01",
    title: "Build for the real problem, not the demo.",
    desc: "AI is a tool, not a solution in itself. Systems must be designed around user needs and measurable outcomes."
  },
  {
    num: "02",
    title: "Start simple before adding complexity.",
    desc: "Heuristics first, machine learning second, deep learning last. A robust deterministic system often outperforms a fragile probabilistic one."
  },
  {
    num: "03",
    title: "Treat AI as part of a complete software system.",
    desc: "Models are only as good as the pipelines that feed them and the applications that serve them. Engineering fundamentals matter."
  },
  {
    num: "04",
    title: "Design for reliability and scalability.",
    desc: "Edge cases in AI are infinite. Architectures must fail gracefully, log comprehensively, and scale predictably."
  },
  {
    num: "05",
    title: "Measure outcomes, not just model accuracy.",
    desc: "F1 scores don't matter if latency is too high or the UX is poor. Optimize for the complete product experience."
  }
];

export const Principles: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      itemsRef.current.forEach((item, index) => {
        if (!item) return;
        gsap.fromTo(item,
          { opacity: 0, x: -30 },
          {
            opacity: 1,
            x: 0,
            duration: 1,
            delay: index * 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 70%",
            }
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="w-full py-32 px-4 md:px-12 bg-[#050505] text-white border-t border-white/10">
      <div className="w-full max-w-6xl mx-auto flex flex-col md:flex-row gap-16">
        <div className="w-full md:w-1/3">
          <h2 className="text-sm uppercase tracking-[0.3em] text-white/50 mb-4">Mindset</h2>
          <h3 className="font-editorial text-4xl md:text-5xl font-bold leading-tight sticky top-24">
            Engineering<br />Principles
          </h3>
        </div>
        
        <div className="w-full md:w-2/3 flex flex-col space-y-16">
          {principles.map((p, i) => (
            <div key={i} ref={el => { itemsRef.current[i] = el; }} className="flex gap-6 md:gap-12 group cursor-default">
              <span className="font-modern text-xl md:text-2xl font-black text-white/20 group-hover:text-emerald-500 transition-colors duration-500">{p.num}</span>
              <div className="flex flex-col">
                <h4 className="font-editorial text-2xl md:text-3xl font-bold mb-3">{p.title}</h4>
                <p className="font-modern text-white/60 text-base leading-relaxed max-w-xl">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
