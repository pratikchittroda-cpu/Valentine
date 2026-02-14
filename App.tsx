import React, { useState } from 'react';
import FloatingHearts from './components/FloatingHearts';
import InteractiveBackground from './components/InteractiveBackground';
import Proposal from './components/Proposal';
import Celebration from './components/Celebration';
import MusicPlayer from './components/MusicPlayer';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Mail } from 'lucide-react';

const App: React.FC = () => {
  const [started, setStarted] = useState(false);
  const [accepted, setAccepted] = useState(false);

  return (
    <div className="min-h-screen relative overflow-x-hidden font-sans text-gray-800 pb-20 cursor-default select-none">
      {/* Updated Background Gradient - More Pinkish */}
      <div className="fixed inset-0 bg-gradient-to-br from-valentine-100 via-valentine-200 to-valentine-300 -z-20" />
      
      {/* Interactive Elements */}
      <FloatingHearts />
      {/* Pass accepted state to trigger continuous confetti mode */}
      <InteractiveBackground celebrating={accepted} />

      <AnimatePresence mode="wait">
        {!started ? (
          <motion.div 
            key="intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4 bg-valentine-50/30 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ repeat: Infinity, duration: 2, repeatType: "reverse" }}
              className="mb-8 relative"
            >
              <Heart className="w-32 h-32 text-valentine-500 fill-valentine-500 drop-shadow-2xl" />
              <motion.div 
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 bg-valentine-400 rounded-full blur-xl -z-10"
              />
            </motion.div>
            
            <h1 className="text-5xl md:text-7xl font-cursive text-valentine-800 mb-8 text-center drop-shadow-sm">
              For My Special Person
            </h1>
            
            <button
              onClick={() => setStarted(true)}
              className="group bg-gradient-to-r from-valentine-500 to-valentine-600 hover:from-valentine-600 hover:to-valentine-800 text-white font-bold py-5 px-16 rounded-full text-2xl shadow-2xl transition-all hover:scale-105 hover:shadow-valentine-500/50 flex items-center gap-4 ring-4 ring-white/50"
            >
              <Mail className="w-8 h-8 group-hover:animate-bounce" />
              Open Card
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="w-full"
          >
            {/* Main Content */}
            <main className="container mx-auto px-4 flex flex-col items-center min-h-screen justify-center gap-8 py-10">
              
              {/* Proposal Section includes the Animation sequence */}
              <div id="proposal" className="w-full flex justify-center items-center flex-grow">
                {!accepted ? (
                  <Proposal onAccept={() => setAccepted(true)} />
                ) : (
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="text-center mt-20"
                  >
      
                  </motion.div>
                )}
              </div>
              
            </main>

            {/* Celebration Overlay */}
            {accepted && <Celebration />}
            
            {/* Music Player */}
            <MusicPlayer />

            {/* Footer */}
            <footer className="w-full py-6 text-center text-valentine-800/60 relative z-10 font-cursive text-xl">
              <p>Made with all my ❤️</p>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;