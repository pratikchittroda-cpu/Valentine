import React from 'react';
import { motion } from 'framer-motion';
import { Photo } from '../types';

// Using DiceBear 'Micah' style for that hand-drawn doodle look
// Configured to show two girls together in each frame
const DOODLES: Photo[] = [
  { 
    id: 1, 
    urls: [
      'https://api.dicebear.com/9.x/micah/svg?seed=Jessica&baseColor=f9c9b6&hair=pixie&mouth=laughing',
      'https://api.dicebear.com/9.x/micah/svg?seed=Sarah&baseColor=ac6651&hair=full&mouth=smile'
    ],
    caption: 'Best friends', 
    rotation: -3 
  },
  { 
    id: 2, 
    urls: [
      'https://api.dicebear.com/9.x/micah/svg?seed=Emily&baseColor=f9c9b6&hair=full&mouth=pucker',
      'https://api.dicebear.com/9.x/micah/svg?seed=Ashley&baseColor=f9c9b6&hair=pixie&mouth=laughing'
    ],
    caption: 'Long Distance but Still closer to each other', 
    rotation: 2 
  },
  { 
    id: 3, 
    urls: [
      'https://api.dicebear.com/9.x/micah/svg?seed=Olivia&baseColor=ac6651&hair=pixie&mouth=smile',
      'https://api.dicebear.com/9.x/micah/svg?seed=Sophia&baseColor=f9c9b6&hair=doug&mouth=pucker'
    ],
    caption: 'Happy Vibes Only', 
    rotation: -1 
  },
  { 
    id: 4, 
    urls: [
      'https://api.dicebear.com/9.x/micah/svg?seed=Emma&baseColor=f9c9b6&hair=full&mouth=laughing',
      'https://api.dicebear.com/9.x/micah/svg?seed=Ava&baseColor=ac6651&hair=pixie&mouth=smile'
    ],
    caption: 'Better Together', 
    rotation: 4 
  },
];

const PhotoGallery: React.FC = () => {
  return (
    <div className="w-full max-w-6xl mx-auto py-12 px-4 relative z-10">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-cursive text-valentine-800 mb-4">Our Memories</h2>
        <p className="text-valentine-500 font-sans">Two halves of a whole heart ✨</p>
      </div>

      <div className="flex flex-wrap justify-center gap-8 md:gap-12">
        {DOODLES.map((doodle) => (
          <motion.div
            key={doodle.id}
            className="bg-white p-4 shadow-xl rounded-sm w-72 md:w-80 cursor-pointer border-2 border-dashed border-gray-200"
            whileHover={{ scale: 1.05, rotate: 0, zIndex: 20, borderColor: '#ff0a54' }}
            initial={{ rotate: doodle.rotation, opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            {/* Image Container */}
            <div className="w-full h-64 bg-valentine-50 overflow-hidden mb-4 relative rounded-sm">
              <div className="flex items-end justify-center h-full w-full pb-2">
                {/* Girl 1 */}
                <img 
                  src={doodle.urls[0]} 
                  alt="Doodle 1" 
                  className="w-40 h-40 object-contain -mr-10 z-10 transform -rotate-6 transition-transform hover:scale-110 hover:z-30" 
                />
                {/* Girl 2 */}
                <img 
                  src={doodle.urls[1]} 
                  alt="Doodle 2" 
                  className="w-40 h-40 object-contain -ml-10 z-20 transform rotate-6 transition-transform hover:scale-110" 
                />
              </div>
            </div>
            
            <div className="text-center">
              <p className="font-cursive text-2xl text-valentine-800">{doodle.caption}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default PhotoGallery;