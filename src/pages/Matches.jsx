import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, Star, MapPin, Sparkles } from 'lucide-react';
import gsap from 'gsap';

const PROFILES = [
  {
    id: 1,
    name: "Jessica Smith",
    age: 20,
    department: "Psychology, 3rd Sem",
    bio: "Coffee addict & late night coder. Looking for study buddies! ☕✨",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    name: "Alex Chen",
    age: 21,
    department: "Engineering, 5th Sem",
    bio: "I can fix your laptop but I can't fix my sleep schedule. 🛠️⚡",
    image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    name: "Mia Johnson",
    age: 19,
    department: "Arts, 1st Sem",
    bio: "Painting my way through college. Let's collab! 🎨🌈",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  }
];

const Matches = () => {
  const [cards, setCards] = useState(PROFILES);
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".discovery-header", {
        opacity: 0,
        y: -20,
        duration: 1,
        ease: "power3.out"
      });
      
      gsap.from(".action-btn", {
        scale: 0,
        opacity: 0,
        stagger: 0.2,
        duration: 1,
        delay: 0.5,
        ease: "back.out(2)"
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const removeCard = (id, action) => {
    setCards((prev) => prev.filter(card => card.id !== id));
  };

  return (
    <div ref={containerRef} className="px-4 h-[calc(100vh-200px)] flex flex-col relative items-center justify-center overflow-hidden">
      <div className="discovery-header absolute top-0 w-full flex justify-between items-center px-4 mb-4">
        <div className="flex flex-col">
          <h2 className="text-2xl font-black text-white tracking-tight">Discovery</h2>
          <p className="text-[10px] text-neutral-500 font-black uppercase tracking-[0.2em] mt-0.5">Find your peers</p>
        </div>
        <div className="px-4 py-2 bg-primary/10 text-primary rounded-2xl text-[10px] font-black uppercase tracking-widest border border-primary/20 backdrop-blur-xl">
          10 SWIPES LEFT
        </div>
      </div>

      <div className="w-full h-[65vh] relative max-w-sm mt-8">
        <AnimatePresence>
          {cards.map((card, index) => {
            const isTop = index === cards.length - 1;
            
            return (
              <motion.div
                key={card.id}
                className="absolute w-full h-full glass-card overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.6)] origin-bottom cursor-grab active:cursor-grabbing"
                style={{ zIndex: index }}
                initial={{ scale: 0.9, opacity: 0, y: 40 }}
                animate={{ 
                  scale: isTop ? 1 : 0.92 - (cards.length - 1 - index) * 0.04,
                  opacity: 1, 
                  y: isTop ? 0 : (cards.length - 1 - index) * -25,
                  rotate: isTop ? 0 : (index % 2 === 0 ? 2 : -2)
                }}
                exit={{ x: index % 2 === 0 ? 500 : -500, opacity: 0, rotate: index % 2 === 0 ? 45 : -45 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                drag={isTop ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                onDragEnd={(e, info) => {
                  if (info.offset.x > 120) removeCard(card.id, 'like');
                  else if (info.offset.x < -120) removeCard(card.id, 'pass');
                }}
              >
                <div className="w-full h-full relative">
                  <img src={card.image} alt={card.name} className="w-full h-full object-cover" />
                  
                  {/* Glass Info Overlay */}
                  <div className="absolute bottom-4 left-4 right-4 glass-panel p-6 rounded-[32px] border-white/20">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="text-3xl font-black text-white leading-none tracking-tighter">
                          {card.name}, {card.age}
                        </h3>
                        <p className="text-xs font-bold text-primary mt-2 flex items-center gap-1.5 uppercase tracking-widest">
                          <Sparkles size={12} className="fill-current" /> {card.department}
                        </p>
                      </div>
                      <div className="p-3 rounded-full bg-white/10 text-white backdrop-blur-md">
                        <MapPin size={20} />
                      </div>
                    </div>
                    <p className="text-neutral-300 text-sm mt-4 font-medium leading-relaxed line-clamp-2 italic">
                      "{card.bio}"
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
        
        {cards.length === 0 && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-neutral-500 glass-card">
            <div className="w-24 h-24 rounded-full bg-neutral-800/30 flex items-center justify-center mb-6 relative">
              <div className="absolute inset-0 bg-primary/20 blur-3xl animate-pulse" />
              <Star size={48} className="text-primary/50 relative z-10" />
            </div>
            <h3 className="text-2xl font-black text-white tracking-tight mb-2">Caught up!</h3>
            <p className="text-xs font-bold text-center px-12 text-neutral-500 uppercase tracking-widest leading-loose">
              You've seen all the students for today.
            </p>
            <button 
              onClick={() => setCards(PROFILES)}
              className="mt-8 px-8 py-3 bg-white/5 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all border border-white/5"
            >
              Reset Swipes
            </button>
          </div>
        )}
      </div>

      <div className="flex gap-8 mt-10">
        <button 
          onClick={() => cards.length > 0 && removeCard(cards[cards.length - 1].id, 'pass')}
          className="action-btn w-18 h-18 rounded-full glass-panel flex items-center justify-center text-red-500 hover:bg-red-500 hover:text-white transition-all shadow-[0_20px_40px_-10px_rgba(239,68,68,0.3)] border-red-500/20"
        >
          <X size={36} strokeWidth={3} />
        </button>
        <button 
          onClick={() => cards.length > 0 && removeCard(cards[cards.length - 1].id, 'like')}
          className="action-btn w-18 h-18 rounded-full glass-panel flex items-center justify-center text-green-500 hover:bg-green-500 hover:text-white transition-all shadow-[0_20px_40px_-10px_rgba(34,197,94,0.3)] border-green-500/20"
        >
          <Heart size={36} strokeWidth={3} className="fill-current" />
        </button>
      </div>
    </div>
  );
};

export default Matches;
