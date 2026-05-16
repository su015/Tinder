import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, Star } from 'lucide-react';

const PROFILES = [
  {
    id: 1,
    name: "Jessica Smith",
    age: 20,
    department: "Psychology, 3rd Sem",
    bio: "Coffee addict & late night coder. Looking for study buddies!",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    name: "Alex Chen",
    age: 21,
    department: "Engineering, 5th Sem",
    bio: "I can fix your laptop but I can't fix my sleep schedule.",
    image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    name: "Mia Johnson",
    age: 19,
    department: "Arts, 1st Sem",
    bio: "Painting my way through college.",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  }
];

const Matches = () => {
  const [cards, setCards] = useState(PROFILES);

  const removeCard = (id, action) => {
    setCards((prev) => prev.filter(card => card.id !== id));
    // Here you would handle the swipe action (like/pass)
  };

  return (
    <div className="px-4 h-[calc(100vh-200px)] flex flex-col relative items-center justify-center">
      <div className="absolute top-0 w-full flex justify-between items-center px-4 mb-4">
        <h2 className="text-2xl font-bold text-white">Discovery</h2>
        <div className="px-3 py-1 bg-primary/20 text-primary rounded-full text-xs font-bold border border-primary/30">
          10 Swipes Left
        </div>
      </div>

      <div className="w-full h-[65vh] relative max-w-sm mt-8">
        <AnimatePresence>
          {cards.map((card, index) => {
            const isTop = index === cards.length - 1;
            
            return (
              <motion.div
                key={card.id}
                className="absolute w-full h-full glass-card overflow-hidden shadow-2xl origin-bottom"
                style={{ zIndex: index }}
                initial={{ scale: 0.95, opacity: 0, y: 20 }}
                animate={{ 
                  scale: isTop ? 1 : 0.95 - (cards.length - 1 - index) * 0.05,
                  opacity: 1, 
                  y: isTop ? 0 : (cards.length - 1 - index) * -20
                }}
                exit={{ x: -500, opacity: 0 }}
                drag={isTop ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                onDragEnd={(e, info) => {
                  if (info.offset.x > 100) removeCard(card.id, 'like');
                  else if (info.offset.x < -100) removeCard(card.id, 'pass');
                }}
              >
                <img src={card.image} alt={card.name} className="w-full h-full object-cover" />
                <div className="absolute bottom-0 w-full bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent p-6 pt-20">
                  <h3 className="text-3xl font-bold text-white flex items-end gap-2">
                    {card.name} <span className="text-xl font-normal text-slate-300">{card.age}</span>
                  </h3>
                  <p className="text-sm text-primary font-medium mt-1">{card.department}</p>
                  <p className="text-slate-300 text-sm mt-3 line-clamp-2">{card.bio}</p>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
        
        {cards.length === 0 && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400 glass-card">
            <div className="w-20 h-20 rounded-full bg-slate-800/50 flex items-center justify-center mb-4">
              <Star size={32} className="text-primary/50" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">You're all caught up!</h3>
            <p className="text-sm text-center px-8">Come back later for more potential connections.</p>
          </div>
        )}
      </div>

      <div className="flex gap-6 mt-8">
        <button 
          onClick={() => cards.length > 0 && removeCard(cards[cards.length - 1].id, 'pass')}
          className="w-16 h-16 rounded-full glass-panel flex items-center justify-center text-red-400 hover:bg-red-500/20 hover:text-red-500 transition-all shadow-lg hover:-translate-y-1"
        >
          <X size={32} />
        </button>
        <button 
          onClick={() => cards.length > 0 && removeCard(cards[cards.length - 1].id, 'like')}
          className="w-16 h-16 rounded-full glass-panel flex items-center justify-center text-green-400 hover:bg-green-500/20 hover:text-green-500 transition-all shadow-lg hover:-translate-y-1"
        >
          <Heart size={32} className="fill-current" />
        </button>
      </div>
    </div>
  );
};

export default Matches;
