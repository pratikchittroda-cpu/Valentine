import React, { useState, useRef, useEffect } from 'react';
import { motion, useAnimation, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';

interface ProposalProps {
  onAccept: () => void;
}

const Proposal: React.FC<ProposalProps> = ({ onAccept }) => {
  // State for the animation sequence
  // 0: Init, 1: Walking In, 2: Meeting & Bubble, 3: Show Question
  const [step, setStep] = useState(0);

  // State for the runner button
  const [isRunning, setIsRunning] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  
  const containerRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const controls = useAnimation();

  // Animation Sequence Effect
  useEffect(() => {
    const sequence = async () => {
      // Step 1: Walking in (handled by layout animation delay)
      setStep(1);
      
      // Step 2: Show Bubble after walking in
      await new Promise(r => setTimeout(r, 2000));
      setStep(2);

      // Step 3: Show Question after reading bubble
      await new Promise(r => setTimeout(r, 3000));
      setStep(3);
    };

    sequence();
  }, []);

  // Function to move the button to a random position
  const runAway = () => {
    if (!containerRef.current || !btnRef.current) return;

    const containerRect = containerRef.current.getBoundingClientRect();
    const btnRect = btnRef.current.getBoundingClientRect();

    const margin = 20;
    const maxWidth = containerRect.width - btnRect.width - margin;
    const maxHeight = containerRect.height - btnRect.height - margin;

    const getRandom = (max: number) => Math.random() * max;

    let newX = getRandom(maxWidth);
    let newY = getRandom(maxHeight);

    if (isRunning) {
        let attempts = 0;
        while (attempts < 10) {
            const dist = Math.hypot(newX - position.x, newY - position.y);
            if (dist > 100) break;
            newX = getRandom(maxWidth);
            newY = getRandom(maxHeight);
            attempts++;
        }
    }

    const finalX = Math.max(margin, Math.min(newX, maxWidth));
    const finalY = Math.max(margin, Math.min(newY, maxHeight));

    setPosition({ x: finalX, y: finalY });
    setIsRunning(true);
  };

  useEffect(() => {
    if (isRunning) {
      controls.start({
        position: 'absolute',
        left: position.x,
        top: position.y,
        transition: { type: "spring", stiffness: 400, damping: 15 }
      });
    }
  }, [position, isRunning, controls]);

  // Avatars - Configured for White skin (f9c9b6) and Black hair (000000)
  // Kunjan: Glasses, Full Hair
  const girl1 = "https://api.dicebear.com/9.x/micah/svg?seed=Kunjan&baseColor=f9c9b6&hair=full&hairColor=000000&glasses=round&glassesProbability=100&facialHairProbability=0&mouth=smile";
  
  // Mansi: No Glasses, Pixie Hair
  const girl2 = "https://api.dicebear.com/9.x/micah/svg?seed=Mansi&baseColor=f9c9b6&hair=pixie&hairColor=000000&glassesProbability=0&facialHairProbability=0&mouth=laughing";

  return (
    <div 
      ref={containerRef}
      className="relative w-full max-w-4xl min-h-[600px] mx-auto bg-white/60 backdrop-blur-md rounded-3xl shadow-2xl p-4 md:p-8 flex flex-col items-center justify-center overflow-hidden border-4 border-valentine-200"
    >
      <div className="w-full flex flex-col items-center z-20">
        
        {/* Animation Scene */}
        <div className="relative w-full h-64 md:h-80 mb-8 flex items-end justify-center">
             {/* Kunjan - Enters from Left */}
             <motion.div
                initial={{ x: -200, opacity: 0 }}
                animate={{ x: -20, opacity: 1 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="flex flex-col items-center z-10 mx-2"
             >
                 <img 
                    src={girl1} 
                    alt="Kunjan" 
                    className="w-32 h-32 md:w-48 md:h-48 object-contain hover:scale-110 transition-transform duration-300" 
                 />
                 <p className="mt-2 text-xl font-cursive text-valentine-800 font-bold tracking-wide">Kunjan</p>
             </motion.div>
             
             {/* Mansi - Enters from Right */}
             <motion.div
                initial={{ x: 200, opacity: 0 }}
                animate={{ x: 20, opacity: 1 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="flex flex-col items-center z-10 mx-2"
             >
                 <img 
                    src={girl2} 
                    alt="Mansi" 
                    className="w-32 h-32 md:w-48 md:h-48 object-contain hover:scale-110 transition-transform duration-300" 
                 />
                 <p className="mt-2 text-xl font-cursive text-valentine-800 font-bold tracking-wide">Mansi</p>
             </motion.div>

             {/* Heart in middle */}
             {step >= 1 && (
                 <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 1.5, type: "spring" }}
                    className="absolute bottom-40 md:bottom-52"
                 >
                     <Heart className="w-16 h-16 text-valentine-500 fill-valentine-500 animate-pulse drop-shadow-lg" />
                 </motion.div>
             )}

             {/* Speech Bubble */}
             <AnimatePresence>
                {step === 2 && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="absolute -top-10 bg-white px-8 py-4 rounded-3xl rounded-bl-none shadow-xl border-2 border-valentine-200"
                    >
                        <p className="font-cursive text-2xl text-valentine-600">I have something to ask...</p>
                    </motion.div>
                )}
             </AnimatePresence>
        </div>

        {/* The Question Area */}
        <AnimatePresence mode="wait">
            {step < 3 ? (
                <motion.div 
                    key="waiting"
                    exit={{ opacity: 0, height: 0 }}
                    className="h-20" 
                />
            ) : (
                <motion.div
                    key="question"
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-center w-full"
                >
                    <h1 className="text-4xl md:text-6xl font-cursive text-valentine-800 mb-8 leading-tight drop-shadow-sm filter">
                        Will you be my <br/> <span className="text-valentine-500">Valentine?</span>
                    </h1>

                    {/* Button Container */}
                    <div className="flex flex-col md:flex-row gap-6 md:gap-12 items-center justify-center mt-8 w-full static h-32">
                        {/* Yes Button */}
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={onAccept}
                            className="bg-gradient-to-r from-valentine-500 to-valentine-600 hover:from-valentine-600 hover:to-valentine-800 text-white font-bold py-4 px-12 rounded-full text-2xl shadow-xl transition-all duration-300 flex items-center gap-3 z-30 border-2 border-white/20 cursor-pointer ring-4 ring-valentine-200/50"
                        >
                            <Heart className="w-8 h-8 fill-current animate-bounce" />
                            YES!
                        </motion.button>

                        {/* No Button - The Runner */}
                        <motion.button
                            ref={btnRef}
                            animate={controls}
                            onMouseEnter={runAway}
                            onMouseOver={runAway}
                            onTouchStart={() => runAway()}
                            onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            runAway();
                            }}
                            className={`
                            font-bold py-4 px-12 rounded-full text-xl shadow-lg z-30 transition-colors duration-200 border-2 border-valentine-300
                            bg-white hover:bg-valentine-50 text-valentine-800
                            ${!isRunning ? 'relative' : 'absolute'} 
                            `}
                        >
                            No
                        </motion.button>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
        
        {step >= 3 && (
            <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2 }}
                className="mt-6 text-valentine-600/80 text-xl font-cursive animate-pulse pointer-events-none"
            >
            {isRunning ? "Nice try! 😉 You can't escape my love!" : "(Hint: The pink button looks nice!)"}
            </motion.p>
        )}
      </div>
    </div>
  );
};

export default Proposal;