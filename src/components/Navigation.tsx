import React, { useState, useEffect } from 'react';

export const Navigation: React.FC = () => {
  const [activeSection, setActiveSection] = useState('story');
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.scrollY > 50;
    }
    return false;
  });

  const scrollTo = (id: string) => {
    // @ts-ignore
    if (window.lenis) {
      if (id === 'story') {
        // @ts-ignore
        window.lenis.scrollTo(0, { offset: 0, duration: 1.5 });
      } else {
        // @ts-ignore
        window.lenis.scrollTo(`#${id}`, { offset: 0, duration: 1.5 });
      }
      return;
    }

    // Fallback
    if (id === 'story') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const projectsEl = document.getElementById('projects');
      const contactEl = document.getElementById('contact');
      
      const scrollY = window.scrollY;
      
      // Show navigation when the user starts scrolling down
      if (scrollY > 50) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
      
      const scrollPos = scrollY + window.innerHeight / 3;
      
      if (contactEl && scrollPos >= contactEl.offsetTop) {
        setActiveSection('contact');
      } else if (projectsEl && scrollPos >= projectsEl.offsetTop) {
        setActiveSection('projects');
      } else {
        setActiveSection('story');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Initial check
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div 
      className="fixed bottom-6 md:bottom-8 left-1/2 z-[100]"
      style={{
        transform: `translate(-50%, ${isVisible ? '0px' : '30px'}) scale(${isVisible ? 1 : 0.96})`,
        opacity: isVisible ? 1 : 0,
        visibility: isVisible ? 'visible' : 'hidden',
        pointerEvents: isVisible ? 'auto' : 'none',
        transition: 'all 500ms cubic-bezier(0.22, 1, 0.36, 1)'
      }}
    >
      <nav className="flex items-center p-1.5 bg-white/10 backdrop-blur-lg border border-white/20 rounded-full shadow-2xl">
        <button
          onClick={() => scrollTo('projects')}
          className={`px-4 md:px-6 py-2 md:py-2.5 rounded-full font-modern text-[10px] md:text-xs tracking-widest uppercase transition-all duration-300 ${
            activeSection === 'projects' 
              ? 'bg-white text-[#050505] font-bold' 
              : 'text-white/70 hover:text-white hover:bg-white/10'
          }`}
        >
          Selected Work
        </button>
        <button
          onClick={() => scrollTo('story')}
          className={`px-4 md:px-6 py-2 md:py-2.5 rounded-full font-modern text-[10px] md:text-xs tracking-widest uppercase transition-all duration-300 ${
            activeSection === 'story' 
              ? 'bg-white text-[#050505] font-bold' 
              : 'text-white/70 hover:text-white hover:bg-white/10'
          }`}
        >
          The Story
        </button>
        <button
          onClick={() => scrollTo('contact')}
          className={`px-4 md:px-6 py-2 md:py-2.5 rounded-full font-modern text-[10px] md:text-xs tracking-widest uppercase transition-all duration-300 whitespace-nowrap ${
            activeSection === 'contact' 
              ? 'bg-white text-[#050505] font-bold' 
              : 'text-white/70 hover:text-white hover:bg-white/10'
          }`}
        >
          Let's Connect
        </button>
      </nav>
    </div>
  );
};
