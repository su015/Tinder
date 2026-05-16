import React from 'react';
import { motion } from 'framer-motion';
import { Search, Book, Users, Star } from 'lucide-react';

const Explore = () => {
  return (
    <div className="px-4 pb-6 flex flex-col gap-6">
      {/* Search Bar */}
      <div className="relative">
        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-400">
          <Search size={20} />
        </div>
        <input 
          type="text" 
          placeholder="Search students, notes, clubs..." 
          className="w-full glass-panel pl-12 pr-4 py-4 rounded-xl text-white placeholder:text-slate-500 outline-none focus:border-primary/50 transition-colors shadow-lg"
        />
      </div>

      {/* Suggested Friends */}
      <section>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Users size={20} className="text-primary" /> Suggested
          </h2>
          <button className="text-sm text-primary hover:underline">See all</button>
        </div>
        
        <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-2">
          {[1, 2, 3, 4].map((item) => (
            <motion.div 
              key={`suggested-${item}`}
              className="min-w-[120px] glass-card p-4 flex flex-col items-center gap-2 flex-shrink-0"
              whileHover={{ y: -5 }}
            >
              <img src={`https://ui-avatars.com/api/?name=User+${item}&background=random`} alt="User" className="w-16 h-16 rounded-full border-2 border-white/10" />
              <div className="text-center">
                <p className="text-white font-medium text-sm">John Doe</p>
                <p className="text-slate-400 text-xs text-center w-full truncate">CS, 3rd Sem</p>
              </div>
              <button className="w-full mt-2 py-1.5 bg-primary/20 text-primary hover:bg-primary hover:text-white transition-colors rounded-lg text-xs font-bold">
                Add
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Note Requests */}
      <section>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Book size={20} className="text-blue-400" /> Note Requests
          </h2>
        </div>
        
        <div className="flex flex-col gap-3">
          {[
            { id: 1, req: "DBMS Complete Notes", sem: "Semester 5", reward: 50 },
            { id: 2, req: "Calculus 101 Midterms", sem: "Semester 1", reward: 20 },
            { id: 3, req: "Computer Networks Lab", sem: "Semester 5", reward: 100 },
          ].map((note) => (
            <motion.div 
              key={`note-${note.id}`}
              className="glass-card p-4 flex justify-between items-center"
              whileHover={{ scale: 1.02 }}
            >
              <div>
                <h3 className="font-semibold text-white">{note.req}</h3>
                <p className="text-xs text-slate-400">{note.sem}</p>
              </div>
              <div className="flex flex-col items-end gap-2">
                <div className="flex items-center gap-1 bg-yellow-500/20 text-yellow-500 px-2 py-1 rounded-md text-xs font-bold">
                  <Star size={12} className="fill-current" /> {note.reward} pts
                </div>
                <button className="text-xs text-blue-400 hover:underline">Upload</button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Explore;
