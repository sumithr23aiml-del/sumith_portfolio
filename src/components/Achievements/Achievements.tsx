import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, Trophy } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const achievements = [
  {
    icon: <Award size={24} />,
    title: "Certifications",
    items: [
      "Python Basics, SQL & Software Engineer Certification | HackerRank (2025)",
      "Prompt Engineering Certification | DeepLearning.AI (2026)"
    ]
  },
  {
    icon: <Trophy size={24} />,
    title: "Competitions",
    items: [
      "Secured 2nd place in Interzonal College-Level Volleyball Tournament",
      "Participated in college-level Hackathon, building an ML solution under a 24-hour constraint"
    ]
  }
];

export const Achievements: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card, _index) => {
        if (!card) return;
        gsap.fromTo(card, 
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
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
      <div className="w-full max-w-6xl mx-auto">
        <header className="mb-16 text-center md:text-left">
          <h2 className="text-sm uppercase tracking-[0.3em] text-white/50 mb-4">Beyond The Code</h2>
          <h3 className="font-editorial text-4xl md:text-6xl font-bold">Achievements</h3>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {achievements.map((group, index) => (
            <div 
              key={index}
              ref={el => { cardsRef.current[index] = el; }}
              className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors duration-500"
            >
              <div className="text-blue-400 mb-6">
                {group.icon}
              </div>
              <h4 className="font-editorial text-2xl font-bold mb-6">{group.title}</h4>
              <ul className="space-y-4">
                {group.items.map((item, i) => (
                  <li key={i} className="flex items-start text-white/70">
                    <div className="w-1.5 h-1.5 rounded-full bg-white/30 mr-3 mt-2 shrink-0"></div>
                    <span className="font-modern text-sm leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
