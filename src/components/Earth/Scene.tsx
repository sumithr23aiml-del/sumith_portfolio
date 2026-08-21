import React, { useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Sphere, Text, Stars, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const Scene: React.FC = () => {
  const { viewport } = useThree();
  const earthRef = useRef<THREE.Mesh>(null);
  const textRef = useRef<any>(null);
  const starsGroupRef = useRef<THREE.Group>(null);

  const atmosphereRef = useRef<THREE.Mesh>(null);

  // Load realistic Earth texture
  const colorMap = useTexture('https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg');

  useFrame((_state, delta) => {
    // Earth rotation
    if (earthRef.current) {
      earthRef.current.rotation.y += delta * 0.1;
    }
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Entrance Animation Timeline (Plays once when revealed)
      const entranceTl = gsap.timeline({
        scrollTrigger: {
          trigger: document.body,
          start: "30vh top", // Triggers when newspaper is slightly torn
          once: true
        }
      });

      // Set initial states for entrance
      if (earthRef.current && earthRef.current.material) {
        (earthRef.current.material as THREE.Material).transparent = true;
        (earthRef.current.material as THREE.Material).opacity = 0;
      }
      if (atmosphereRef.current && atmosphereRef.current.material) {
        (atmosphereRef.current.material as THREE.Material).opacity = 0;
      }
      if (textRef.current && textRef.current.material) {
        textRef.current.material.opacity = 0;
        textRef.current.position.y = 0; // Starts a bit lower than final 0.5
        textRef.current.scale.set(0.9, 0.9, 0.9);
      }

      // Build Entrance Timeline
      if (earthRef.current) {
        entranceTl.to(earthRef.current.material, { opacity: 1, duration: 2, ease: "power2.out" }, 0.3);
      }
      if (atmosphereRef.current) {
        entranceTl.to(atmosphereRef.current.material, { opacity: 0.15, duration: 2, ease: "power2.out" }, 0.3);
      }
      if (textRef.current) {
        entranceTl.to(textRef.current.material, { opacity: 0.9, duration: 2.5, ease: "power2.out" }, 1.0);
        entranceTl.to(textRef.current.position, { y: 0.5, duration: 2.5, ease: "power3.out" }, 1.0);
        entranceTl.to(textRef.current.scale, { x: 1, y: 1, z: 1, duration: 2.5, ease: "power3.out" }, 1.0);
      }

      // 2. Exit/Fade-Out Timeline (Scrubbed with scroll, after unwrap)
      const exitTl = gsap.timeline({
        scrollTrigger: {
          trigger: document.body,
          start: () => `${window.innerHeight}px top`,
          end: "+=400",
          scrub: true,
        }
      });

      if (textRef.current) {
        exitTl.to(textRef.current.material, { opacity: 0 }, 0);
      }
      if (starsGroupRef.current) {
        const starMats: any[] = [];
        starsGroupRef.current.traverse((c: any) => {
          if (c.isPoints && c.material) {
            c.material.transparent = true;
            starMats.push(c.material);
          }
        });
        if (starMats.length > 0) {
          exitTl.to(starMats, { opacity: 0 }, 0);
        }
      }
    });
    
    return () => ctx.revert();
  }, []);

  return (
    <>
      <ambientLight intensity={0.1} />
      <directionalLight position={[5, 3, 5]} intensity={2} color="#ffffff" />
      <pointLight position={[-5, -3, -5]} intensity={1} color="#0055ff" />
      
      {/* Cinematic Space Background */}
      <group ref={starsGroupRef}>
        <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
      </group>
      
      {/* Huge WELCOME text positioned behind the Earth - responsive size */}
      <Text
        ref={textRef}
        position={[0, 0.5, -4]}
        fontSize={Math.min(viewport.width / 4, 3)} // Ensure it never overflows
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.1}
        material-opacity={0.9}
        material-transparent={true}
        font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyeMZhrib2Bg-4.ttf"
      >
        WELCOME
      </Text>

      {/* Core Earth - Photorealistic planet */}
      <Sphere ref={earthRef} args={[2.5, 64, 64]} position={[0, -2.5, 0]}>
        <meshStandardMaterial 
          map={colorMap}
          roughness={0.8}
          metalness={0.1}
          transparent={true} // Must be true for GSAP opacity animation
        />
      </Sphere>

      {/* Subtle Atmospheric Glow around Earth */}
      <Sphere ref={atmosphereRef} args={[2.55, 64, 64]} position={[0, -2.5, 0]}>
        <meshBasicMaterial 
          color="#44aaff" 
          transparent={true} 
          opacity={0.15} 
          blending={THREE.AdditiveBlending}
          side={THREE.BackSide}
        />
      </Sphere>
    </>
  );
};
