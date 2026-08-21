import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BookOpen } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const publications = [
  {
    title: "AI Tutor for Visually Impaired Students",
    journal: "Anna University Journal",
    year: "2024",
    description: "An AI-powered educational assistant enabling visually impaired students to access learning materials through voice interaction. Integrated Speech Recognition and Text-to-Speech modules."
  },
  {
    title: "AI Foul Detection System",
    journal: "Anna University Journal",
    year: "2024",
    description: "A real-time foul detection system using MediaPipe Pose and Hands, detecting service-line, center-line, and net-touch violations with visual overlays."
  }
];

export const Publications: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      itemsRef.current.forEach((item, _index) => {
        if (!item) return;
        gsap.fromTo(item, 
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: item,
              start: "top 90%",
            }
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="w-full py-24 px-4 md:px-12 bg-[#050505] text-white">
      <div className="w-full max-w-4xl mx-auto">
        <header className="mb-16 text-center md:text-left">
          <h2 className="text-sm uppercase tracking-[0.3em] text-white/50 mb-4">Research & Papers</h2>
          <h3 className="font-editorial text-4xl md:text-6xl font-bold flex items-center justify-center md:justify-start gap-4">
            Publications <BookOpen size={40} className="text-blue-400" />
          </h3>
        </header>

        <div className="space-y-12 border-t border-white/20 pt-12">
          {publications.map((pub, index) => (
            <div 
              key={index}
              ref={el => { itemsRef.current[index] = el; }}
              className="flex flex-col md:flex-row gap-8 justify-between items-start group"
            >
              <div className="w-full md:w-3/4">
                <h4 className="font-editorial text-2xl md:text-3xl font-bold mb-3 group-hover:text-blue-400 transition-colors duration-300">
                  "{pub.title}"
                </h4>
                <p className="font-modern text-base text-white/70 leading-relaxed mb-4">
                  {pub.description}
                </p>
              </div>
              <div className="w-full md:w-1/4 flex flex-col md:text-right border-l-2 border-blue-500/50 pl-4 md:pl-0 md:border-l-0 md:border-r-2 md:pr-4">
                <span className="font-modern text-sm uppercase tracking-widest text-white/50 mb-1">Journal</span>
                <span className="font-editorial text-lg font-bold text-white/90 mb-4">{pub.journal}</span>
                
                <span className="font-modern text-sm uppercase tracking-widest text-white/50 mb-1">Year</span>
                <span className="font-modern text-lg font-black text-white/30">{pub.year}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
