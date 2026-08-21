import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Hero } from './components/Hero/Hero';
import { TearTransition } from './components/TearTransition/TearTransition';
import { Earth } from './components/Earth/Earth';
import { Capabilities } from './components/Capabilities/Capabilities';
import { Principles } from './components/Principles/Principles';
import { Projects } from './components/Projects/Projects';
import { Timeline } from './components/Timeline/Timeline';
import { Achievements } from './components/Achievements/Achievements';
import { Publications } from './components/Publications/Publications';
import { Contact } from './components/Contact/Contact';
import { Navigation } from './components/Navigation';
import { CustomCursor } from './components/CustomCursor/CustomCursor';
import { SystemThinking } from './components/SystemThinking/SystemThinking';
import { Architecture } from './components/Architecture/Architecture';
import { Workflow } from './components/Workflow/Workflow';
import { Certifications } from './components/Certifications';
import { Journey } from './components/Journey/Journey';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const introTextEntranceRef = useRef<HTMLDivElement>(null);
  const introTextExitRef = useRef<HTMLDivElement>(null);
  const portfolioRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    // Force scroll to top on load/refresh so user always starts at Newspaper
    window.scrollTo(0, 0);

    // Initialize Lenis for smooth scrolling
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    // @ts-ignore
    window.lenis = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const lenisRaf = (time: number) => {
      lenis.raf(time * 1000);
    };
    
    gsap.ticker.add(lenisRaf);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      // 1. Cinematic Entrance Animation (plays once when revealed)
      if (introTextEntranceRef.current) {
        gsap.fromTo(introTextEntranceRef.current, 
          { opacity: 0, filter: 'blur(10px)', y: 15 },
          { 
            opacity: 0.9, filter: 'blur(0px)', y: 0, 
            duration: 2, delay: 1.4, ease: "power2.out",
            scrollTrigger: {
              trigger: document.body,
              start: "30vh top", // Trigger when newspaper is partially torn
              once: true
            }
          }
        );
      }

      // 2. Smoothly fade out intro text on scroll, AFTER the newspaper tear finishes
      // We trigger this exactly when the portfolio section starts entering the viewport
      if (introTextExitRef.current && portfolioRef.current) {
        gsap.to(introTextExitRef.current, {
          opacity: 0,
          y: -20, // Optional slight upward drift
          scrollTrigger: {
            trigger: portfolioRef.current,
            start: "top bottom", // When portfolio top hits viewport bottom
            end: "+=400", // Fade out over 400px of scrolling
            scrub: true,
          }
        });
      }
    });

    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach(t => t.kill());
      gsap.ticker.remove(lenisRaf);
      lenis.destroy();
    };
  }, []);

  return (
    <main className="w-full bg-[#050505] overflow-x-hidden text-white font-modern">
      <CustomCursor />
      
      {/* FIXED BACKGROUND: The Space Scene */}
      <div className="fixed inset-0 w-full h-screen z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/10 via-[#050505] to-[#050505]"></div>
        <Earth />
        {/* The Text in front of the Earth */}
        <div ref={introTextExitRef} className="absolute inset-0 flex items-center justify-center pointer-events-none mt-[20vh]">
          <div ref={introTextEntranceRef}>
            <h2 className="text-sm md:text-xl font-bold tracking-[0.2em] uppercase drop-shadow-2xl">
              To the world of Sumith R.
            </h2>
          </div>
        </div>
      </div>

      {/* SCROLLABLE FOREGROUND */}
      <div className="relative z-10 w-full">
        
        {/* Viewport 1: TearTransition wrapping the Newspaper Cover (Initial Landing) */}
        <TearTransition frontContent={<Hero />}>
          {/* This is the content inside the tear: a transparent window to the fixed Space scene */}
          <div className="w-full h-full bg-transparent"></div>
        </TearTransition>
        
        {/* Rest of the portfolio sections */}
        <div ref={portfolioRef} className="relative z-20 bg-[#050505]">
          <Capabilities />
          <Principles />
          <SystemThinking />
          <Architecture />
          <Workflow />
          <Certifications />
          <Projects />
          <Journey />
          <Timeline />
          <Achievements />
          <Publications />
          <Contact />
        </div>
      </div>

      <Navigation />
    </main>
  );
}

export default App;
