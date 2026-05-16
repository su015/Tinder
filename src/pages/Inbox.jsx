import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Search, Heart, Shield, CheckCheck, Clock } from 'lucide-react';
import gsap from 'gsap';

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
  const inboxRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".chat-item", {
        opacity: 0,
        x: -40,
        stagger: 0.1,
        duration: 0.8,
        ease: "power3.out"
      });
      
      gsap.from(".inbox-header", {
        opacity: 0,
        y: -20,
        duration: 1,
        ease: "power2.out"
      });
    }, inboxRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={inboxRef} className="px-4 pb-6 flex flex-col gap-6 h-full">
      <div className="inbox-header flex justify-between items-center px-2">
        <div>
          <h2 className="text-2xl font-black text-white tracking-tighter">Messages</h2>
          <p className="text-[10px] text-neutral-500 font-bold uppercase tracking-widest mt-0.5">Inbox</p>
        </div>
        <div className="relative group">
          <Search size={18} className="absolute inset-y-0 left-4 my-auto text-neutral-500 group-focus-within:text-primary transition-colors" />
          <input 
            type="text" 
            placeholder="Search..." 
            className="w-32 focus:w-48 glass-panel pl-10 pr-4 py-3 rounded-2xl text-white placeholder:text-neutral-600 outline-none focus:border-primary/50 transition-all text-xs font-bold"
          />
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {CHATS.map((chat) => (
          <div
            key={chat.id}
            className="chat-item glass-card p-4 flex items-center gap-5 cursor-pointer hover:bg-white/[0.08] transition-all relative overflow-hidden group"
          >
            <div className="relative shrink-0">
              <div className="absolute inset-0 bg-primary/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <img src={chat.avatar} alt={chat.name} className={`w-15 h-15 rounded-[22px] object-cover border-2 relative z-10 ${chat.isMatch ? 'border-primary' : chat.isAdmin ? 'border-red-500' : 'border-white/10'}`} />
              {chat.isMatch && (
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-gradient-to-br from-primary to-orange-500 rounded-full border-2 border-neutral-900 flex items-center justify-center z-20 shadow-lg shadow-primary/20">
                  <Heart size={10} className="text-white fill-current" />
                </div>
              )}
              {chat.isAdmin && (
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-red-500 rounded-full border-2 border-neutral-900 flex items-center justify-center z-20 shadow-lg shadow-red-500/20">
                  <Shield size={10} className="text-white fill-current" />
                </div>
              )}
            </div>
            
            <div className="flex-1 min-w-0 relative z-10">
              <div className="flex justify-between items-center mb-1.5">
                <h3 className={`font-black text-sm tracking-tight truncate ${chat.isAdmin ? 'text-red-400' : 'text-white'}`}>
                  {chat.name}
                </h3>
                <span className="text-[9px] font-black text-neutral-600 uppercase tracking-widest flex items-center gap-1">
                  <Clock size={10} /> {chat.time}
                </span>
              </div>
              <p className={`text-xs truncate font-medium ${chat.unread ? 'text-neutral-100' : 'text-neutral-500'}`}>
                {chat.lastMessage}
              </p>
            </div>
            
            <div className="flex flex-col items-end gap-2 shrink-0 relative z-10">
              {chat.unread > 0 ? (
                <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center text-[10px] font-black text-white shadow-xl shadow-primary/20">
                  {chat.unread}
                </div>
              ) : (
                <CheckCheck size={16} className="text-blue-500 opacity-60" />
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-auto chat-item glass-card p-5 bg-primary/5 border-primary/20">
        <h4 className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-2">Campus Tip</h4>
        <p className="text-xs text-neutral-400 font-medium leading-relaxed">
          Matches are more likely to respond if you mention a mutual class or interest! 💡
        </p>
      </div>
    </div>
  );
};

export default Inbox;
