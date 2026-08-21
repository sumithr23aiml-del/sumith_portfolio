import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const timelineData = [
  {
    year: "2023 - Present",
    title: "B.Tech in Artificial Intelligence & Machine Learning",
    institution: "Sri Shakthi Institute of Engineering and Technology",
    description: "Developing a deep theoretical and practical foundation in core AI/ML principles, data structures, algorithm design, and software engineering. Architecting end-to-end projects spanning computer vision, natural language processing, and scalable backends.",
  },
  {
    year: "Foundation",
    title: "Mathematics & Computer Science",
    institution: "Velavan Higher Secondary School",
    description: "Built a strong analytical foundation in advanced mathematics and introductory programming logic, laying the groundwork for complex problem-solving in computing.",
  }
];

export const Timeline: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Entire section left-to-right slide-in reveal
      if (wrapperRef.current) {
        gsap.fromTo(wrapperRef.current,
          { opacity: 0, x: -80 },
          {
            opacity: 1,
            x: 0,
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%",
            }
          }
        );
      }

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

      itemsRef.current.forEach((item, _i) => {
        if (!item) return;

        const dot = item.querySelector('.timeline-dot');

        if (dot) {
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
        }
        
        gsap.fromTo(item,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: item,
              start: "top 85%",
            }
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="w-full py-24 px-4 md:px-12 bg-[#050505] text-white relative"
    >
      <div ref={wrapperRef} className="w-full relative">

      {/* Existing Content */}
      <div className="w-full max-w-4xl mx-auto relative z-10">
        <header className="mb-20 text-center md:text-left">
          <h2 className="text-sm uppercase tracking-[0.3em] text-white/50 mb-4">Academic Background</h2>
          <h3 className="font-editorial text-4xl md:text-6xl font-bold">Education</h3>
        </header>

        <div className="relative ml-4 md:ml-8 space-y-16 pb-12">
          
          {/* Background Line */}
          <div className="absolute left-0 top-0 bottom-0 w-px bg-white/10 z-0"></div>
          
          {/* Animated Fill Line */}
          <div 
            ref={lineRef}
            className="absolute left-0 top-0 bottom-0 w-px bg-emerald-500 z-0 origin-top"
          ></div>

          {timelineData.map((item, index) => (
            <div 
              key={index} 
              ref={el => { itemsRef.current[index] = el; }}
              className="relative pl-8 md:pl-16"
            >
              {/* Timeline Dot */}
              <div className="timeline-dot absolute -left-[7.5px] top-1.5 w-4 h-4 rounded-full border-2 border-white/20 bg-[#050505] z-10 transition-colors duration-300"></div>
              
              <div className="flex flex-col">
                <span className="font-modern text-sm uppercase tracking-widest text-blue-400 mb-2">
                  {item.year}
                </span>
                <h4 className="font-editorial text-2xl md:text-3xl font-bold mb-2 text-balance">
                  {item.title}
                </h4>
                <p className="font-modern text-sm text-white/60 uppercase tracking-widest mb-4">
                  {item.institution}
                </p>
                <p className="font-modern text-base text-white/70 leading-relaxed max-w-2xl">
                  {item.description}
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
