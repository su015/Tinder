import React from 'react';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';

const CHATS = [
  {
    id: 1,
    name: "Jessica Smith",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
    lastMessage: "Are you going to the tech symposium tomorrow?",
    time: "2m",
    unread: 2,
    isMatch: true
  },
  {
    id: 2,
    name: "Alex Chen",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
    lastMessage: "Thanks for the notes man!",
    time: "1h",
    unread: 0,
    isMatch: false
  },
  {
    id: 3,
    name: "Campus Admin",
    avatar: "https://ui-avatars.com/api/?name=Admin&background=ef4444&color=fff",
    lastMessage: "Important: Main gate will be closed from 10 PM tonight.",
    time: "5h",
    unread: 0,
    isMatch: false,
    isAdmin: true
  }
];

const Inbox = () => {
  return (
    <div className="px-4 pb-6 flex flex-col gap-6 h-full">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">Messages</h2>
        <div className="relative">
          <Search size={20} className="absolute inset-y-0 left-3 my-auto text-slate-400" />
          <input 
            type="text" 
            placeholder="Search..." 
            className="w-full glass-panel pl-10 pr-4 py-2 rounded-full text-white placeholder:text-slate-500 outline-none focus:border-primary/50 transition-colors text-sm"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        {CHATS.map((chat, idx) => (
          <motion.div
            key={chat.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="glass-card p-4 flex items-center gap-4 cursor-pointer hover:bg-slate-800/60 transition-colors"
          >
            <div className="relative">
              <img src={chat.avatar} alt={chat.name} className={`w-14 h-14 rounded-full object-cover border-2 ${chat.isMatch ? 'border-primary' : chat.isAdmin ? 'border-red-500' : 'border-white/10'}`} />
              {chat.isMatch && (
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-gradient-to-br from-primary to-orange-500 rounded-full border-2 border-slate-900 flex items-center justify-center">
                  <span className="text-[10px] text-white">♥</span>
                </div>
              )}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-center mb-1">
                <h3 className={`font-semibold text-white truncate ${chat.isAdmin ? 'text-red-400' : ''}`}>
                  {chat.name}
                </h3>
                <span className="text-xs text-slate-500">{chat.time}</span>
              </div>
              <p className={`text-sm truncate ${chat.unread ? 'text-white font-medium' : 'text-slate-400'}`}>
                {chat.lastMessage}
              </p>
            </div>
            
            {chat.unread > 0 && (
              <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center text-xs font-bold text-white shadow-lg shadow-primary/30">
                {chat.unread}
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Inbox;
