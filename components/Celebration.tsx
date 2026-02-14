import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const Celebration: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    let animationId: number;
    let isAutoScrolling = true;
    let currentScroll = 0;
    const speed = 0.5; // Pixel per frame speed

    const animateScroll = () => {
      if (!isAutoScrolling || !container) return;

      // Stop if reached the bottom (with a small buffer)
      if (container.scrollTop + container.clientHeight >= container.scrollHeight - 1) {
        isAutoScrolling = false;
        return;
      }

      currentScroll += speed;
      container.scrollTop = currentScroll;
      animationId = requestAnimationFrame(animateScroll);
    };

    // Delay the start of auto-scroll
    const startTimeout = setTimeout(() => {
      if (container.scrollHeight > container.clientHeight) {
        animationId = requestAnimationFrame(animateScroll);
      }
    }, 1500);

    // Stop auto-scroll on any user interaction
    const stopScroll = () => {
      isAutoScrolling = false;
      cancelAnimationFrame(animationId);
    };

    container.addEventListener('wheel', stopScroll);
    container.addEventListener('touchstart', stopScroll);
    container.addEventListener('mousedown', stopScroll);

    return () => {
      clearTimeout(startTimeout);
      cancelAnimationFrame(animationId);
      if (container) {
        container.removeEventListener('wheel', stopScroll);
        container.removeEventListener('touchstart', stopScroll);
        container.removeEventListener('mousedown', stopScroll);
      }
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-valentine-500/90 backdrop-blur-sm p-4"
    >
      <div 
        ref={scrollContainerRef}
        className="bg-white rounded-3xl p-6 md:p-8 text-center max-w-2xl w-full shadow-2xl relative overflow-hidden max-h-[85vh] overflow-y-auto custom-scrollbar"
      >
        {/* Animated Background Hearts inside modal */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
             {[...Array(10)].map((_, i) => (
               <motion.div
                key={i}
                className="absolute text-pink-100"
                initial={{ top: '100%', left: `${Math.random() * 100}%` }}
                animate={{ top: '-20%' }}
                transition={{ duration: Math.random() * 2 + 2, repeat: Infinity, ease: 'linear' }}
               >
                 <Heart className="w-12 h-12 fill-current" />
               </motion.div>
             ))}
        </div>

        <div className="relative z-10 flex flex-col items-center pb-8">
            {/* Header / Title */}
            <div className="mb-6">
                <span className="text-4xl block mb-2">💌</span>
                <h2 className="text-2xl md:text-3xl font-cursive text-valentine-800 font-bold leading-tight">
                    🌸 Across Miles, Same Madness 🌸
                </h2>
                <p className="text-valentine-600 italic text-sm md:text-base mt-2">— for my forever best friend</p>
            </div>

            {/* Poem Body */}
            <div className="space-y-6 text-valentine-800 font-cursive text-xl md:text-2xl leading-relaxed">
                <p>
                    👧✨<br/>
                    We grew up together —<br/>
                    mud pies and dreams,<br/>
                    trading secrets<br/>
                    and chocolate schemes. 🍫
                </p>

                <p>
                    From scraped knees<br/>
                    to sunny skies,<br/>
                    we learned to laugh,<br/>
                    we learned to rise. ☀️
                </p>

                <p>
                    💌<br/>
                    Now miles apart,<br/>
                    yet somehow near,<br/>
                    you’re still the voice<br/>
                    I love to hear. 📞
                </p>

                <p>
                    The time zones change,<br/>
                    but not our code —<br/>
                    our friendship stays<br/>
                    its timeless mode. 💫
                </p>

                <p>
                    🖍️<br/>
                    You’re my partner in joy<br/>
                    since crayons and glue,<br/>
                    no one feels<br/>
                    quite like you do. 💖
                </p>

                <p>
                    We may have grown,<br/>
                    we may have flown,<br/>
                    but this friendship?<br/>
                    Forever our own. 🌷
                </p>
            </div>
            
            <div className="mt-8 pt-4 border-t border-valentine-100 w-full">
                <p className="text-valentine-400 text-sm font-sans uppercase tracking-widest">Forever & Always</p>
            </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Celebration;