import React, { useRef, useLayoutEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: "01",
    title: "APISense AI Integration",
    subtitle: "AI-Powered Developer Tool / Systems Architecture",
    problem: "Developers spend significant time manually parsing API documentation and writing boilerplate integration code.",
    approach: "Built a Retrieval-Augmented Generation (RAG) pipeline that ingests API docs, embeds them into a vector database, and uses an LLM to dynamically generate SDK wrappers and auth guides.",
    architecture: "User Query → API Layer\n      ↓\nVector DB (ChromaDB) ← API Docs Ingestion\n      ↓\nLLM Context Construction\n      ↓\nCode Generation (React Client)",
    decisions: "Chose FastAPI for high-performance async processing. Selected ChromaDB for local, low-latency vector retrieval.",
    challenges: "Handling complex nested JSON schemas from unstructured documentation required custom parsing heuristics before embedding.",
    outcome: "Automated wrapper class generation, significantly reducing manual API integration time.",
    tech: ["Python", "FastAPI", "LLM", "RAG", "ChromaDB", "React"]
  },
  {
    id: "02",
    title: "AI Foul Detection",
    subtitle: "Real-time Computer Vision System / Edge Inference",
    problem: "Volleyball officiating is prone to human error, especially for fast-paced line and net violations.",
    approach: "Designed a real-time computer vision pipeline utilizing pose and hand landmark analysis to algorithmically determine rule violations.",
    architecture: "Video Feed (30fps) → Frame Extraction\n      ↓\nYOLO (Player BBox) + MediaPipe (Pose/Hands)\n      ↓\nSpatial Coordinate Logic\n      ↓\nViolation Detection & Overlay",
    decisions: "Used MediaPipe over heavier models to maintain 30 FPS inference speed without requiring dedicated GPU hardware.",
    challenges: "Occlusion when multiple players overlap at the net was mitigated using temporal tracking of keypoints.",
    outcome: "Achieved ~90% detection accuracy on test footage and published findings as a research paper.",
    tech: ["Python", "OpenCV", "YOLO", "MediaPipe", "NumPy"]
  },
  {
    id: "03",
    title: "AI Tutor for Visually Impaired",
    subtitle: "Voice-Interactive Assistant / NLP",
    problem: "Visually impaired students lack accessible, real-time interactive tools to query educational materials.",
    approach: "Developed an end-to-end voice interface that processes spoken audio, runs NLP inference to answer queries, and synthesizes speech back to the user.",
    architecture: "Spoken Audio → Speech Recognition\n      ↓\nNLP Processing (Intent/Entity Extraction)\n      ↓\nKnowledge Retrieval\n      ↓\nText-to-Speech Synthesis",
    decisions: "Integrated lightweight speech models to minimize latency and ensure a seamless conversational experience.",
    challenges: "Handling ambient noise and varying accents required robust audio preprocessing before the NLP layer.",
    outcome: "Created a seamless, low-latency voice learning environment for visually impaired users.",
    tech: ["Python", "NLP", "Speech Recognition", "Text-to-Speech"]
  },
  {
    id: "04",
    title: "Data Download Duplication Alert System",
    subtitle: "DATA MONITORING SYSTEM / BACKEND AUTOMATION",
    problem: "Redundant data usage and inefficient monitoring due to un-tracked and duplicate user download activities.",
    approach: "Built a data monitoring system to track user download activities and implemented user-wise tracking with duplicate detection logic.",
    architecture: "User Download Request → API Layer\n      ↓\nActivity Tracker (Python Backend)\n      ↓\nDuplicate Detection (MySQL/SQL)\n      ↓\nAlert Generation",
    decisions: "Utilized Python and SQL for scalable backend logic, ensuring robust relational data integrity with MySQL.",
    challenges: "Ensuring high-performance duplicate detection without adding significant latency to the download process.",
    outcome: "Successfully reduced redundant data usage and significantly improved overall monitoring efficiency.",
    tech: ["Python", "SQL", "MySQL", "Backend Logic", "Data Monitoring"]
  }
];

export const Projects: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      projectsRef.current.forEach((project, _i) => {
        if (!project) return;
        
        gsap.fromTo(project,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: project,
              start: "top 85%",
            }
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" ref={sectionRef} className="w-full py-32 px-4 md:px-12 bg-[#050505] text-white">
      <div className="w-full max-w-7xl mx-auto">
        <header className="mb-24 text-center md:text-left border-b border-white/20 pb-8 flex justify-between items-end">
          <div>
            <h2 className="text-sm uppercase tracking-[0.3em] text-white/50 mb-4">Engineering Case Studies</h2>
            <h3 className="font-editorial text-5xl md:text-7xl font-bold">Projects</h3>
          </div>
          <span className="opacity-40 text-xs font-modern hidden md:inline-block mb-2">// SECT_03</span>
        </header>

        <div className="flex flex-col space-y-16">
          {projects.map((project, index) => {
            const isExpanded = expandedId === project.id;
            return (
              <div 
                key={project.id}
                ref={el => { projectsRef.current[index] = el; }}
                data-cursor={isExpanded ? "CLOSE ↗" : "EXPLORE ↗"}
                onClick={() => setExpandedId(isExpanded ? null : project.id)}
                className={`project-card group flex flex-col md:flex-row gap-12 md:gap-6 lg:gap-12 items-start cursor-pointer transition-all duration-700 ${isExpanded ? 'bg-[#0a0a0a] p-8 md:p-12 rounded-2xl border border-white/10 shadow-2xl scale-[1.02] z-10' : 'hover:scale-[1.01] hover:bg-[#0a0a0a]/50 p-4 rounded-xl'}`}
              >
                {/* Left Column: Title & Metadata */}
                <div className={`w-full flex flex-col transition-all duration-500 ${isExpanded ? 'md:w-1/3' : 'md:w-5/12'}`}>
                  <span className={`font-modern font-black transition-colors duration-500 ${isExpanded ? 'text-4xl text-emerald-500/40 mb-2' : 'text-6xl text-white/10 mb-4 group-hover:text-emerald-500/20'}`}>
                    {project.id}
                  </span>
                  <h4 className={`font-editorial font-bold mb-2 transition-colors duration-500 ${isExpanded ? 'text-2xl text-emerald-400' : 'text-3xl md:text-4xl group-hover:text-emerald-400'}`}>
                    {project.title}
                  </h4>
                  <p className="text-xs uppercase tracking-widest text-emerald-500/70 mb-8">
                    {project.subtitle}
                  </p>
                  
                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((t, i) => (
                      <span 
                        key={i} 
                        className="px-3 py-1.5 rounded bg-white/5 border border-white/10 text-[10px] tracking-widest uppercase text-white/70"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {!isExpanded && (
                    <div className="mt-4 flex items-center text-xs font-modern uppercase tracking-widest text-white/40 group-hover:text-white/80 transition-colors">
                      <span className="mr-2">View Case Study</span>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                    </div>
                  )}
                </div>

                {/* Vertical Divider (Desktop only) */}
                <div className="hidden md:block w-px bg-gradient-to-b from-transparent via-[rgba(34,120,90,0.35)] to-transparent relative self-stretch opacity-60 group-hover:opacity-100 transition-opacity duration-500 shrink-0">
                  <div className="absolute top-1/4 bottom-1/4 -left-[1px] w-[3px] bg-gradient-to-b from-transparent via-[rgba(60,160,120,0.15)] to-transparent blur-[2px] rounded-full pointer-events-none"></div>
                </div>

                {/* Right Column: Case Study Details (Expandable) */}
                <div className={`w-full transition-all duration-700 overflow-hidden flex flex-col space-y-8 font-modern ${isExpanded ? 'md:w-2/3 max-h-[2000px] opacity-100' : 'md:w-7/12 max-h-[100px] md:max-h-[120px] opacity-60 group-hover:opacity-100'}`}>
                  
                  <div>
                    <h5 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-2">Problem</h5>
                    <p className={`text-sm md:text-base text-white/80 leading-relaxed ${!isExpanded && 'line-clamp-2 md:line-clamp-3'}`}>{project.problem}</p>
                  </div>

                  {isExpanded && (
                    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                      <div className="mb-8">
                        <h5 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-2">System Approach</h5>
                        <p className="text-sm md:text-base text-white/80 leading-relaxed mb-4">{project.approach}</p>
                        <div className="bg-[#050505] border border-white/5 p-4 md:p-6 rounded-lg overflow-x-auto">
                          <pre className="text-emerald-500/80 text-xs md:text-sm font-mono whitespace-pre">{project.architecture}</pre>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                        <div>
                          <h5 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-2">Key Decisions</h5>
                          <p className="text-sm text-white/70 leading-relaxed">{project.decisions}</p>
                        </div>
                        <div>
                          <h5 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-2">Challenges</h5>
                          <p className="text-sm text-white/70 leading-relaxed">{project.challenges}</p>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-white/10">
                        <h5 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-2">Outcome</h5>
                        <p className="text-sm text-white/90 leading-relaxed font-semibold">{project.outcome}</p>
                      </div>
                    </div>
                  )}
                  
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
