import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code2, BrainCircuit, Database, Eye, MessageSquare, Wrench } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const skills = [
  {
    category: "AI & Machine Learning",
    icon: <BrainCircuit size={32} className="mb-4 text-indigo-500" />,
    items: ["Python", "NumPy", "Pandas", "Scikit-learn", "TensorFlow"]
  },
  {
    category: "Generative AI",
    icon: <MessageSquare size={32} className="mb-4 text-pink-500" />,
    items: ["LLMs", "Prompt Engineering", "RAG", "LangChain", "Gemini"]
  },
  {
    category: "Computer Vision",
    icon: <Eye size={32} className="mb-4 text-purple-500" />,
    items: ["OpenCV", "MediaPipe", "YOLO", "CNNs"]
  },
  {
    category: "Data & Databases",
    icon: <Database size={32} className="mb-4 text-yellow-500" />,
    items: ["SQL", "MySQL", "MongoDB", "ChromaDB", "FAISS"]
  },
  {
    category: "Engineering & Deployment",
    icon: <Code2 size={32} className="mb-4 text-emerald-500" />,
    items: ["FastAPI", "Flask", "Docker", "Git/GitHub", "APIs"]
  },
  {
    category: "Systems Architecture",
    icon: <Wrench size={32} className="mb-4 text-gray-400" />,
    items: ["Microservices", "Data Pipelines", "Scalable Backends", "System Design"]
  }
];

const exploring = [
  "AI Agents & Agentic Workflows",
  "Advanced RAG Architectures",
  "Production LLM Systems",
  "AI System Design",
  "Model Deployment & MLOps"
];

export const Capabilities: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card, _index) => {
        if (!card) return;
        gsap.fromTo(card, 
          { y: 100, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
            }
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="w-full min-h-screen py-24 px-4 md:px-12 bg-[#050505] text-white flex flex-col items-center">
      <div className="w-full max-w-6xl">
        <header className="mb-20 text-center md:text-left">
          <h2 className="text-sm uppercase tracking-[0.3em] text-white/50 mb-4">Technical Expertise</h2>
          <h3 className="font-editorial text-4xl md:text-6xl font-bold">Skills</h3>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {skills.map((skillGroup, index) => (
            <div 
              key={index}
              ref={el => { cardsRef.current[index] = el; }}
              className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors duration-500 group"
            >
              <div className="transform group-hover:scale-110 group-hover:-translate-y-2 transition-transform duration-500">
                {skillGroup.icon}
              </div>
              <h4 className="text-xl font-bold mb-6 tracking-wide">{skillGroup.category}</h4>
              <ul className="space-y-4">
                {skillGroup.items.map((item, i) => (
                  <li key={i} className="flex items-center text-white/70">
                    <div className="w-1.5 h-1.5 rounded-full bg-white/30 mr-3"></div>
                    <span className="font-modern text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Currently Exploring Section */}
        <div className="w-full border-t border-white/20 pt-16 flex flex-col md:flex-row gap-8 justify-between items-start">
          <div className="w-full md:w-1/3">
            <h3 className="font-editorial text-3xl font-bold mb-4">Currently Exploring</h3>
            <p className="font-modern text-white/60 text-sm">
              Continuous learning is fundamental to engineering. Here is what I am actively researching and building.
            </p>
          </div>
          <div className="w-full md:w-2/3">
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-4">
              {exploring.map((item, index) => (
                <li key={index} className="flex items-center text-lg font-modern tracking-wide group cursor-default">
                  <span className="text-emerald-500 mr-3 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300">→</span>
                  <span className="group-hover:text-white text-white/80 transition-colors duration-300">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
