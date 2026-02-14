import React, { useEffect, useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type ShapeType = 'heart' | 'butterfly';

interface Point {
  id: number;
  x: number;
  y: number;
  color: string;
  type: ShapeType;
}

interface BurstPoint extends Point {
  deltaX: number;
  deltaY: number;
  rotation: number;
  scale: number;
}

interface InteractiveBackgroundProps {
  celebrating?: boolean;
}

const COLORS = ['#ff0a74', '#ff5c9f', '#ff90c4', '#ad0046', '#ffffff', '#ff1493', '#ff69b4', '#d8b4fe', '#f0abfc'];

// Throttle function to limit event firing rate
// Adjusted to 20ms for smoother ~50fps tracking without overloading
const throttle = (func: (...args: any[]) => void, limit: number) => {
  let inThrottle: boolean;
  return function(this: any, ...args: any[]) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
};

const InteractiveBackground: React.FC<InteractiveBackgroundProps> = ({ celebrating }) => {
  const [trails, setTrails] = useState<Point[]>([]);
  const [bursts, setBursts] = useState<BurstPoint[]>([]);
  const trailIdCounter = useRef(0);
  const burstIdCounter = useRef(0);

  // Helper to spawn a burst at a specific coordinate
  const spawnBurst = useCallback((x: number, y: number) => {
    const particleCount = 60;
    
    const newBursts: BurstPoint[] = Array.from({ length: particleCount }).map(() => {
      const angle = Math.random() * Math.PI * 2;
      const velocity = 200 + Math.random() * 600; 
      
      return {
        id: burstIdCounter.current++,
        x: x,
        y: y,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        type: Math.random() > 0.4 ? 'heart' : 'butterfly', 
        deltaX: Math.cos(angle) * velocity,
        deltaY: Math.sin(angle) * velocity,
        rotation: Math.random() * 720 - 360,
        scale: 0.5 + Math.random() * 1.5,
      };
    });

    setBursts((prev) => [...prev, ...newBursts]);
    
    // Cleanup bursts after animation
    setTimeout(() => {
      setBursts((prev) => prev.filter(b => b.id < burstIdCounter.current - particleCount));
    }, 4200);
  }, []);

  // Mouse Trail Effect - Throttled
  useEffect(() => {
    const handleMouseMove = throttle((e: MouseEvent) => {
      const newPoint: Point = {
        id: trailIdCounter.current++,
        x: e.clientX,
        y: e.clientY,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        type: Math.random() > 0.5 ? 'heart' : 'butterfly',
      };
      
      // Keep last 15 points
      setTrails((prev) => [...prev.slice(-15), newPoint]); 
    }, 20); 

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Click Burst Effect
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      spawnBurst(e.clientX, e.clientY);
    };

    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, [spawnBurst]);

  // Automatic Celebration Mode
  useEffect(() => {
    if (!celebrating) return;

    // Trigger initial bursts
    const width = window.innerWidth;
    const height = window.innerHeight;
    spawnBurst(width / 2, height / 2);
    setTimeout(() => spawnBurst(width / 3, height / 3), 300);
    setTimeout(() => spawnBurst(2 * width / 3, 2 * height / 3), 600);

    // Continue spawning bursts
    const interval = setInterval(() => {
       const x = Math.random() * width;
       const y = Math.random() * height * 0.8; 
       spawnBurst(x, y);
    }, 800); 

    return () => clearInterval(interval);
  }, [celebrating, spawnBurst]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[100] overflow-hidden">
      {/* Trail */}
      <AnimatePresence>
        {trails.map((point) => (
          <motion.div
            key={point.id}
            initial={{ scale: 1, opacity: 0.8 }}
            animate={{ scale: 0, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute w-6 h-6 flex items-center justify-center"
            style={{
              left: point.x,
              top: point.y,
              color: point.type === 'heart' ? point.color : undefined, // Only color hearts, butterflies are natural
              transform: 'translate(-50%, -50%)',
            }}
          >
            {point.type === 'heart' ? (
               <svg viewBox="0 0 512 512" fill="currentColor" className="w-full h-full drop-shadow-sm">
                 <path d="M256,448l-30.16-27.45C116.8,323.8,48,261.3,48,184.6C48,122.1,97.1,72,159.6,72c35.2,0,69,16.4,96.4,42.5C283,88.4,316.8,72,352,72c62.5,0,111.6,50.1,111.6,112.6c0,76.7-68.8,139.2-177.8,235.9L256,448z"/>
               </svg>
            ) : (
               <span className="text-xl leading-none select-none filter drop-shadow-sm">🦋</span>
            )}
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Bursts */}
      <AnimatePresence>
        {bursts.map((burst) => (
          <motion.div
            key={burst.id}
            initial={{ x: 0, y: 0, scale: 0, opacity: 1, rotate: 0 }}
            animate={{ 
              x: burst.deltaX, 
              y: burst.deltaY, 
              opacity: [1, 1, 1, 0], 
              scale: burst.scale,
              rotate: burst.rotation
            }}
            transition={{ 
              duration: 4, 
              ease: "easeOut",
              times: [0, 0.1, 0.7, 1] 
            }}
            className="absolute w-8 h-8 flex items-center justify-center"
            style={{
              left: burst.x,
              top: burst.y,
              color: burst.type === 'heart' ? burst.color : undefined
            }}
          >
             {burst.type === 'heart' ? (
               <svg viewBox="0 0 512 512" fill="currentColor" className="w-full h-full drop-shadow-md">
                 <path d="M256,448l-30.16-27.45C116.8,323.8,48,261.3,48,184.6C48,122.1,97.1,72,159.6,72c35.2,0,69,16.4,96.4,42.5C283,88.4,316.8,72,352,72c62.5,0,111.6,50.1,111.6,112.6c0,76.7-68.8,139.2-177.8,235.9L256,448z"/>
               </svg>
             ) : (
               <span className="text-2xl leading-none select-none filter drop-shadow-md">🦋</span>
             )}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default InteractiveBackground;