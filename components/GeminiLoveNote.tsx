import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Feather } from 'lucide-react';

const GeminiLoveNote: React.FC = () => {
  return (
    <div className="w-full max-w-2xl mx-auto mt-16 p-6 md:p-8 bg-white/90 backdrop-blur-md rounded-2xl shadow-xl border-2 border-valentine-200 relative overflow-hidden group">
      {/* Decorative background element */}
      <div className="absolute -right-10 -top-10 w-32 h-32 bg-valentine-100 rounded-full opacity-50 blur-2xl group-hover:bg-valentine-200 transition-colors duration-500"></div>
      
      <div className="text-center mb-8 relative z-10">
        <div className="flex justify-center mb-3">
            <div className="bg-valentine-100 p-3 rounded-full">
                <Feather className="w-8 h-8 text-valentine-600" />
            </div>
        </div>
        <h3 className="text-3xl md:text-4xl font-cursive text-valentine-800 mb-2">A Letter For You</h3>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative bg-valentine-50 p-8 rounded-xl border border-valentine-200 shadow-inner"
      >
        <Quote className="absolute top-4 left-4 w-6 h-6 text-valentine-300 opacity-50" />
        <div className="text-center text-lg md:text-xl font-cursive leading-loose text-valentine-800 whitespace-pre-line px-4">
          {`💌

🌸 Across Miles, Same Madness 🌸
— for my forever best friend

👧✨
We grew up together —
mud pies and dreams,
trading secrets
and chocolate schemes. 🍫

From scraped knees
to sunny skies,
we learned to laugh,
we learned to rise. ☀️

💌
Now miles apart,
yet somehow near,
you’re still the voice
I love to hear. 📞

The time zones change,
but not our code —
our friendship stays
its timeless mode. 💫

🖍️
You’re my partner in joy
since crayons and glue,
no one feels
quite like you do. 💖

We may have grown,
we may have flown,
but this friendship?
Forever our own. 🌷`}
        </div>
        <Quote className="absolute bottom-4 right-4 w-6 h-6 text-valentine-300 opacity-50 transform rotate-180" />
      </motion.div>
    </div>
  );
};

export default GeminiLoveNote;