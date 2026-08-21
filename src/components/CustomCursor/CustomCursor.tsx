import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export const CustomCursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (!cursorRef.current) return;

    // Use GSAP's quickTo for highly performant, lag-free following
    const xTo = gsap.quickTo(cursorRef.current, "x", { duration: 0.15, ease: "power3" });
    const yTo = gsap.quickTo(cursorRef.current, "y", { duration: 0.15, ease: "power3" });

    // Center the cursor exactly on the pointer
    gsap.set(cursorRef.current, { xPercent: -50, yPercent: -50 });

    let lastSpawnTime = 0;
    let lastSpawnPos = { x: 0, y: 0 };

    const spawnParticle = (x: number, y: number) => {
      const container = document.getElementById('cursor-trail-container');
      if (!container) return;

      const particle = document.createElement('div');
      const isStar = Math.random() > 0.5;
      const size = isStar ? Math.random() * 10 + 6 : Math.random() * 4 + 2; 
      
      particle.style.position = 'absolute';
      particle.style.pointerEvents = 'none';
      particle.style.transform = 'translate(-50%, -50%)';
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.zIndex = '9998';

      // Random offset for natural spread
      const offsetX = (Math.random() - 0.5) * 20;
      const offsetY = (Math.random() - 0.5) * 20;
      particle.style.left = `${x + offsetX}px`;
      particle.style.top = `${y + offsetY}px`;

      if (isStar) {
        particle.innerHTML = `<svg viewBox="0 0 512 512" fill="currentColor"><path d="M256 0c0 141.4-114.6 256-256 256 141.4 0 256 114.6 256 256 0-141.4 114.6-256 256-256-141.4 0-256-114.6-256-256z"/></svg>`;
        particle.style.color = Math.random() > 0.5 ? '#d0d0d0' : '#ffffff';
      } else {
        particle.style.borderRadius = '50%';
        particle.style.backgroundColor = Math.random() > 0.5 ? 'rgba(200, 200, 200, 0.5)' : 'rgba(255, 255, 255, 0.4)';
      }

      container.appendChild(particle);

      // GSAP animate particle
      gsap.fromTo(particle, 
        { scale: 0, opacity: 0, rotation: Math.random() * 90 },
        { 
          scale: 1, 
          opacity: 1, 
          rotation: '+=45',
          duration: 0.3, 
          ease: "back.out(1.5)",
          onComplete: () => {
            gsap.to(particle, {
              scale: 0,
              opacity: 0,
              duration: 0.6,
              ease: "power2.in",
              onComplete: () => particle.remove()
            });
          }
        }
      );
    };

    const onMouseMove = (e: MouseEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);

      const now = Date.now();
      const dist = Math.hypot(e.clientX - lastSpawnPos.x, e.clientY - lastSpawnPos.y);

      // Spawn if moved more than 20px and 30ms passed to avoid clustering
      if (dist > 20 && now - lastSpawnTime > 30) {
        spawnParticle(e.clientX, e.clientY);
        lastSpawnPos = { x: e.clientX, y: e.clientY };
        lastSpawnTime = now;
      }
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });

    // Global event delegation for hover states
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Check if the target or any of its ancestors is an interactive element
      const interactiveEl = target.closest('a, button, input, textarea, select, [role="button"], .project-card, .scroll-to-unwrap, .interactive');
      
      if (interactiveEl) {
        setIsHovered(true);
      }
    };

    const handleMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const interactiveEl = target.closest('a, button, input, textarea, select, [role="button"], .project-card, .scroll-to-unwrap, .interactive');
      
      if (interactiveEl) {
        setIsHovered(false);
      }
    };

    document.addEventListener("mouseover", handleMouseOver, { passive: true });
    document.addEventListener("mouseout", handleMouseOut, { passive: true });

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseout", handleMouseOut);
    };
  }, []);

  return (
    <>
      <div id="cursor-trail-container" className="fixed top-0 left-0 w-full h-full pointer-events-none z-[9998] hidden md:block overflow-hidden" />
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] hidden md:flex items-center justify-center will-change-transform"
        style={{ transform: 'translate(-100px, -100px)' }} // Start off-screen
      >
      {/* Outer Circle Indicator */}
      <div
        className="absolute rounded-full"
        style={{
          width: isHovered ? "48px" : "32px",
          height: isHovered ? "48px" : "32px",
          border: isHovered ? "1px solid rgba(220, 220, 220, 0.7)" : "1px solid rgba(180, 180, 180, 0.45)",
          background: "transparent",
          transition: "width 300ms cubic-bezier(0.22, 1, 0.36, 1), height 300ms cubic-bezier(0.22, 1, 0.36, 1), border-color 300ms ease",
        }}
      />
      
      {/* Inner Center Dot */}
      <div
        className="absolute rounded-full"
        style={{
          width: "6px",
          height: "6px",
          backgroundColor: "#d0d0d0",
        }}
      />
      </div>
    </>
  );
};
