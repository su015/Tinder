import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Search, Book, Users, Star, GraduationCap, Laptop, Palette, Globe } from 'lucide-react';
import gsap from 'gsap';

const Explore = () => {
  const exploreRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".explore-section", {
        opacity: 0,
        y: 30,
        stagger: 0.2,
        duration: 0.8,
        ease: "power2.out"
      });
      
      gsap.from(".category-chip", {
        opacity: 0,
        scale: 0.8,
        stagger: 0.1,
        duration: 0.5,
        delay: 0.4,
        ease: "back.out(1.7)"
      });
    }, exploreRef);
    return () => ctx.revert();
  }, []);

  const categories = [
    { name: 'Engineering', icon: Laptop, color: 'text-blue-400' },
    { name: 'Science', icon: Globe, color: 'text-green-400' },
    { name: 'Arts', icon: Palette, color: 'text-pink-400' },
    { name: 'Business', icon: GraduationCap, color: 'text-yellow-400' },
  ];

  return (
    <div ref={exploreRef} className="px-4 pb-6 flex flex-col gap-8">
      {/* Search Section */}
      <div className="explore-section relative group">
        <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-neutral-500 group-focus-within:text-primary transition-colors">
          <Search size={22} />
        </div>
        <input 
          type="text" 
          placeholder="Find notes, peers, or clubs..." 
          className="w-full glass-panel pl-14 pr-5 py-5 rounded-[24px] text-white placeholder:text-neutral-500 outline-none focus:border-primary/50 transition-all shadow-2xl bg-white/[0.03]"
        />
      </div>

      {/* Categories */}
      <div className="explore-section flex gap-3 overflow-x-auto hide-scrollbar pb-2">
        {categories.map((cat, i) => (
          <button key={i} className="category-chip glass-panel px-5 py-3 rounded-2xl flex items-center gap-3 hover:bg-white/10 transition-all shrink-0 border-white/5">
            <cat.icon size={18} className={cat.color} />
            <span className="text-xs font-bold text-white tracking-tight">{cat.name}</span>
          </button>
        ))}
      </div>

      {/* Suggested Friends */}
      <section className="explore-section">
        <div className="flex justify-between items-center mb-5 px-2">
          <h2 className="text-lg font-black text-white flex items-center gap-3">
            <Users size={22} className="text-primary" /> Suggested Peers
          </h2>
          <button className="text-xs font-bold text-primary hover:underline uppercase tracking-widest">See all</button>
        </div>
        
        <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-4">
          {[1, 2, 3, 4].map((item) => (
            <div 
              key={`suggested-${item}`}
              className="min-w-[150px] glass-card p-5 flex flex-col items-center gap-4 flex-shrink-0 group cursor-pointer"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-primary/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <img src={`https://ui-avatars.com/api/?name=User+${item}&background=random`} alt="User" className="w-20 h-20 rounded-[28px] border-2 border-white/10 relative z-10" />
              </div>
              <div className="text-center relative z-10">
                <p className="text-white font-bold text-sm tracking-tight">Student Name</p>
                <p className="text-neutral-500 text-[10px] font-black uppercase tracking-widest mt-1">CS • 3rd Sem</p>
              </div>
              <button className="w-full mt-1 py-2.5 bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all rounded-xl text-xs font-black uppercase tracking-tighter shadow-lg shadow-primary/5">
                Connect
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Note Requests */}
      <section className="explore-section">
        <div className="flex justify-between items-center mb-5 px-2">
          <h2 className="text-lg font-black text-white flex items-center gap-3">
            <Book size={22} className="text-blue-400" /> Note Requests
          </h2>
        </div>
        
        <div className="flex flex-col gap-4">
          {[
            { id: 1, req: "Advanced DBMS Notes", sem: "Semester 5", reward: 50, color: 'border-blue-500/30' },
            { id: 2, req: "Physics II Formulas", sem: "Semester 2", reward: 25, color: 'border-purple-500/30' },
            { id: 3, req: "UI Design Principles", sem: "Semester 4", reward: 100, color: 'border-pink-500/30' },
          ].map((note) => (
            <div 
              key={`note-${note.id}`}
              className={`glass-card p-5 flex justify-between items-center border-l-4 ${note.color} hover:translate-x-2 transition-transform cursor-pointer`}
            >
              <div className="flex flex-col gap-1">
                <h3 className="font-bold text-white text-sm tracking-tight">{note.req}</h3>
                <p className="text-[10px] text-neutral-500 font-bold uppercase tracking-widest">{note.sem}</p>
              </div>
              <div className="flex flex-col items-end gap-3">
                <div className="flex items-center gap-1.5 bg-yellow-500/10 text-yellow-500 px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest border border-yellow-500/10">
                  <Star size={12} className="fill-current" /> {note.reward} PTS
                </div>
                <button className="text-[10px] font-black text-blue-400 hover:text-blue-300 uppercase tracking-[0.2em]">Upload</button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Explore;
