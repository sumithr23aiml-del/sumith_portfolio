import React from 'react';

const row1 = [
  { name: "LangGraph", icon: "🦜" },
  { name: "Gemini", icon: "✨" },
  { name: "ChromaDB", icon: "🗄️" },
  { name: "FAISS", icon: "🔍" },
  { name: "PyTorch", icon: "🔥" },
  { name: "Python", icon: "🐍" },
  { name: "FastAPI", icon: "⚡" },
  { name: "LangChain", icon: "🔗" },
  { name: "Prompt Engineering", icon: "✍️" },
  { name: "RAG", icon: "🧠" },
  { name: "LLMs", icon: "🤖" },
];

const row2 = [
  { name: "Docker", icon: "🐳" },
  { name: "Git / GitHub", icon: "🐙" },
  { name: "MySQL / SQL", icon: "💾" },
  { name: "MongoDB", icon: "🍃" },
  { name: "Scikit-learn", icon: "📉" },
  { name: "LeetCode (270+)", icon: "💻" },
  { name: "React.js", icon: "⚛️" },
  { name: "Next.js", icon: "▲" },
  { name: "TensorFlow", icon: "📈" },
  { name: "OpenCV", icon: "👁️" },
  { name: "MediaPipe", icon: "✋" },
  { name: "YOLO", icon: "🎯" },
  { name: "Flask", icon: "🌶️" },
  { name: "TypeScript", icon: "📘" },
];

const SkillPill = ({ name, icon }: { name: string; icon: string }) => {
  return (
    <div className="flex items-center gap-3 px-5 md:px-7 py-3 md:py-4 rounded-full bg-[#111111] border border-white/10 hover:border-white/30 hover:bg-[#1a1a1a] hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,0.05)] transition-all duration-300 cursor-default shrink-0">
      <span className="text-xl md:text-2xl">{icon}</span>
      <span className="font-modern text-sm md:text-base font-medium text-white/90 tracking-wide">{name}</span>
    </div>
  );
};

export const Skills: React.FC = () => {
  return (
    <div className="w-full mt-24 mb-16 relative z-20">
      {/* Marquee Container */}
      <div className="flex flex-col gap-6 md:gap-8 relative w-full overflow-hidden">
        
        {/* Row 1 */}
        <div 
          className="w-full flex skill-row" 
          style={{ 
            WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
            maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)" 
          }}
        >
          <div className="flex gap-4 md:gap-6 w-max animate-marquee-fast skill-track">
            {/* Group 1 */}
            <div className="flex gap-4 md:gap-6 shrink-0">
              {row1.map((skill, i) => <SkillPill key={`r1g1-${i}`} {...skill} />)}
            </div>
            {/* Group 2 (Duplicate for seamless loop) */}
            <div className="flex gap-4 md:gap-6 shrink-0">
              {row1.map((skill, i) => <SkillPill key={`r1g2-${i}`} {...skill} />)}
            </div>
          </div>
        </div>

        {/* Row 2 */}
        <div 
          className="w-full flex skill-row" 
          style={{ 
            WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
            maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)" 
          }}
        >
          <div className="flex gap-4 md:gap-6 w-max animate-marquee-slow-reverse skill-track">
            {/* Group 1 */}
            <div className="flex gap-4 md:gap-6 shrink-0">
              {row2.map((skill, i) => <SkillPill key={`r2g1-${i}`} {...skill} />)}
            </div>
            {/* Group 2 (Duplicate for seamless loop) */}
            <div className="flex gap-4 md:gap-6 shrink-0">
              {row2.map((skill, i) => <SkillPill key={`r2g2-${i}`} {...skill} />)}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
