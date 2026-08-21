import React from 'react';
import { Mail, FileText } from 'lucide-react';
import { FaLinkedin, FaGithub } from 'react-icons/fa';
import { Skills } from '../Skills/Skills';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="w-full py-32 px-4 md:px-12 bg-[#050505] text-white border-t border-white/10 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-blue-900/20 via-[#050505] to-[#050505] pointer-events-none"></div>
      
      <div className="w-full max-w-4xl mx-auto text-center relative z-10">
        <h2 className="font-editorial text-5xl md:text-8xl font-black tracking-tighter uppercase mb-6">
          Let's Build<br />What's Next.
        </h2>
        
        <p className="font-modern text-lg md:text-xl text-white/50 max-w-2xl mx-auto mb-16 uppercase tracking-widest">
          Learning today. Building tomorrow.
        </p>

        <div className="flex flex-wrap justify-center gap-6 md:gap-12">
          <a 
            data-cursor="EMAIL ME ↗"
            href="mailto:sumithr23aiml@gmail.com"
            className="group flex flex-col items-center gap-4 text-white/70 hover:text-white transition-colors"
          >
            <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-colors">
              <Mail size={24} />
            </div>
            <span className="font-modern text-sm uppercase tracking-widest">Email</span>
          </a>

          <a 
            data-cursor="LINKEDIN ↗"
            href="https://www.linkedin.com/in/sumithml/"
            target="_blank"
            rel="noreferrer"
            className="group flex flex-col items-center gap-4 text-white/70 hover:text-white transition-colors"
          >
            <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-colors">
              <FaLinkedin size={24} />
            </div>
            <span className="font-modern text-sm uppercase tracking-widest">LinkedIn</span>
          </a>

          <a 
            data-cursor="GITHUB ↗"
            href="https://github.com/sumithr23aiml-del"
            target="_blank"
            rel="noreferrer"
            className="group flex flex-col items-center gap-4 text-white/70 hover:text-white transition-colors"
          >
            <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-colors">
              <FaGithub size={24} />
            </div>
            <span className="font-modern text-sm uppercase tracking-widest">GitHub</span>
          </a>

          <a 
            data-cursor="VIEW RESUME ↗"
            href="/resume.pdf"
            download="Sumith R Resume.pdf"
            className="group flex flex-col items-center gap-4 text-white/70 hover:text-white transition-colors"
          >
            <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-colors">
              <FileText size={24} />
            </div>
            <span className="font-modern text-sm uppercase tracking-widest">Resume</span>
          </a>
        </div>
      </div>

      {/* The animated Skills rows inserted right before the footer */}
      <div className="w-full relative z-10 border-t border-white/10 pt-8 mt-24">
        <Skills />
      </div>

      <footer className="pt-8 text-center relative z-10">
        <p className="font-modern text-xs text-white/30 uppercase tracking-[0.2em]">
          © {new Date().getFullYear()} Sumith R. Built with Vite, React & GSAP.
        </p>
      </footer>
    </section>
  );
};
