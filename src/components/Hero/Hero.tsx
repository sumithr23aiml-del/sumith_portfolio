import React from 'react';
import { Mail } from 'lucide-react';
import { FaLinkedin, FaGithub } from 'react-icons/fa';

export const Hero: React.FC = () => {
  const handleResumeDownload = async () => {
    try {
      const response = await fetch('/resume.pdf');

      if (!response.ok) {
        throw new Error(`Resume request failed: ${response.status}`);
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = url;
      link.download = 'Sumith R Resume.pdf';

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Resume download failed:', error);
    }
  };

  return (
    <section className="relative w-full h-screen bg-[#f4f1ea] text-[#1a1a1a] flex flex-col items-center pt-4 md:pt-8 px-4 md:px-8 max-w-[100vw] overflow-hidden box-border">
      {/* Top Header */}
      <header className="w-full max-w-6xl flex justify-between items-center border-b border-black/20 pb-3 md:pb-4 mb-6 md:mb-8">
        <div className="font-editorial text-xs md:text-sm tracking-widest uppercase flex gap-4">
          <span>AI Engineer</span>
        </div>
        <div className="font-editorial text-lg md:text-2xl font-bold tracking-tighter">
          SUMITH R
        </div>
        <div className="font-editorial text-xs md:text-sm tracking-widest uppercase text-right flex gap-4 justify-end">
          <span className="opacity-40 hidden md:inline-block">STATUS: ONLINE</span>
          <span>Coimbatore, IN</span>
        </div>
      </header>

      {/* Main Headline */}
      <div className="w-full max-w-6xl text-center mb-8 md:mb-10 flex flex-col items-center">
        <h1 className="font-editorial text-[clamp(3.5rem,10vw,7.5rem)] leading-[0.85] tracking-tighter uppercase font-black text-balance w-full md:whitespace-nowrap">
          AI ENGINEER
        </h1>
        <h2 className="font-editorial text-[clamp(1.75rem,4vw,3rem)] leading-none tracking-tight mt-3 md:mt-4 font-medium text-[#1a1a1a]">
          Model Building.
        </h2>
        <p className="mt-4 md:mt-6 text-base md:text-lg font-modern max-w-2xl mx-auto italic text-black/70 px-4">
          Building intelligent systems for the future at the intersection of AI, data, and engineering.
        </p>
      </div>

      {/* Newspaper Columns */}
      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 border-t border-black/20 pt-6 md:pt-8">
        
        {/* Left Column - Intro */}
        <div className="md:col-span-3 space-y-6">
          <h3 className="font-editorial font-bold text-xl uppercase border-b border-black/20 pb-2">
            The AI Engineer
          </h3>
          <p className="font-editorial text-justify text-sm leading-relaxed first-letter:text-5xl first-letter:font-bold first-letter:mr-1 first-letter:float-left">
            Designing intelligent systems at the intersection of AI, data, and software. Focused on engineering scalable Machine Learning pipelines, robust Computer Vision systems, and production-ready Generative AI architectures.
          </p>
          <p className="font-editorial text-justify text-sm leading-relaxed">
            I approach AI not just as model training, but as holistic system design—building reliable, high-performance products that solve real-world problems.
          </p>
        </div>

        {/* Center Column - Portrait */}
        <div className="md:col-span-6 flex flex-col items-center border-x border-black/20 px-4 md:px-8">
          <div className="w-full bg-black/5 relative overflow-hidden mb-3 md:mb-4 filter grayscale contrast-125 flex justify-center">
            {/* The Actual Portrait Image */}
            <img 
              src="/portrait.png" 
              alt="Sumith R Portrait" 
              className="w-full h-auto max-h-[45vh] lg:max-h-[55vh] object-contain -translate-y-[10%]"
            />
            {/* Noise overlay for newspaper feel */}
            <div className="absolute inset-0 opacity-[0.15] mix-blend-overlay pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>
          </div>
        </div>

        {/* Right Column - Stats / Quick Links */}
        <div className="md:col-span-3 space-y-6">
          <h3 className="font-editorial font-bold text-xl uppercase border-b border-black/20 pb-2 flex justify-between">
            <span>Inside this Edition</span>
            <span className="opacity-40 text-xs self-end pb-1">// INDEX</span>
          </h3>
          <ul className="space-y-4 font-editorial text-sm">
            <li className="flex justify-between border-b border-black/10 pb-2">
              <span>System Architecture</span>
              <span className="opacity-50">02</span>
            </li>
            <li className="flex justify-between border-b border-black/10 pb-2">
              <span>Production ML</span>
              <span className="opacity-50">05</span>
            </li>
            <li className="flex justify-between border-b border-black/10 pb-2">
              <span>Engineering Case Studies</span>
              <span className="opacity-50">08</span>
            </li>
            <li className="flex justify-between border-b border-black/10 pb-2">
              <span>Infrastructure & APIs</span>
              <span className="opacity-50">12</span>
            </li>
          </ul>

          <div className="pt-8 pointer-events-auto">
            <a data-cursor="EMAIL ME ↗" href="mailto:sumithr23aiml@gmail.com" className="flex items-center gap-2 font-modern text-xs uppercase tracking-widest hover:underline mb-3">
              <Mail size={14} /> sumithr23aiml@gmail.com
            </a>
            <a data-cursor="LINKEDIN ↗" href="https://www.linkedin.com/in/sumithml/" target="_blank" rel="noreferrer" className="flex items-center gap-2 font-modern text-xs uppercase tracking-widest hover:underline mb-3">
              <FaLinkedin size={14} /> linkedin.com/in/sumithml
            </a>
            <a data-cursor="GITHUB ↗" href="https://github.com/sumithr23aiml-del" target="_blank" rel="noreferrer" className="flex items-center gap-2 font-modern text-xs uppercase tracking-widest hover:underline mb-6">
              <FaGithub size={14} /> github.com/sumithr23aiml-del
            </a>
            
            <button data-cursor="VIEW RESUME ↗" onClick={handleResumeDownload} className="inline-block border border-black/80 px-6 py-3 font-editorial font-bold text-sm tracking-widest uppercase hover:bg-black hover:text-[#f4f1ea] transition-colors duration-300 cursor-pointer bg-transparent appearance-none">
              Download Resume
            </button>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <button 
        className="scroll-to-unwrap pointer-events-auto"
        onClick={() => {
          const nextSection = document.getElementById('capabilities') || document.getElementById('projects') || document.getElementById('earth');
          // @ts-ignore
          if (window.lenis) {
            if (nextSection) {
              // @ts-ignore
              window.lenis.scrollTo(nextSection, { offset: 0, duration: 1.5 });
            } else {
              // @ts-ignore
              window.lenis.scrollTo(window.innerHeight, { offset: 0, duration: 1.5 });
            }
            return;
          }
          
          if (nextSection) {
            nextSection.scrollIntoView({
              behavior: 'smooth',
              block: 'start'
            });
          } else {
            window.scrollTo({
              top: window.innerHeight,
              behavior: 'smooth'
            });
          }
        }}
      >
        SCROLL TO UNWRAP
        <span>↓</span>
      </button>
    </section>
  );
};
