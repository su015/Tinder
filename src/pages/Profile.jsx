import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Settings, Shield, Award, BookOpen, Star, LogOut, ChevronRight, LayoutDashboard } from 'lucide-react';
import gsap from 'gsap';

const Profile = () => {
  const navigate = useNavigate();
  const profileRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".profile-header", {
        opacity: 0,
        y: 40,
        duration: 1,
        ease: "power4.out"
      });
      
      gsap.from(".stat-box", {
        opacity: 0,
        y: 20,
        stagger: 0.2,
        duration: 0.8,
        delay: 0.3,
        ease: "back.out(1.7)"
      });

      gsap.from(".achievement-card", {
        opacity: 0,
        x: 30,
        stagger: 0.15,
        duration: 0.8,
        delay: 0.6,
        ease: "power2.out"
      });

      gsap.from(".menu-item", {
        opacity: 0,
        x: -20,
        stagger: 0.1,
        duration: 0.5,
        delay: 1,
        ease: "power1.out"
      });
    }, profileRef);
    return () => ctx.revert();
  }, []);

  const handleLogout = () => {
    // In a real app, clear tokens/session here
    navigate('/auth');
  };

  return (
    <div ref={profileRef} className="px-4 pb-6 flex flex-col gap-6">
      {/* Profile Header */}
      <div className="profile-header glass-card p-6 flex flex-col items-center relative mt-8">
        <div className="absolute -top-10">
          <div className="relative group cursor-pointer">
            <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl group-hover:bg-primary/40 transition-all duration-500" />
            <img 
              src="https://ui-avatars.com/api/?name=User&background=0D8ABC&color=fff&size=200" 
              alt="User" 
              className="w-24 h-24 rounded-full border-4 border-neutral-900 object-cover relative z-10" 
            />
            <div className="absolute bottom-0 right-0 w-7 h-7 bg-blue-500 rounded-full border-4 border-neutral-900 flex items-center justify-center text-white z-20">
              <Shield size={14} className="fill-current" />
            </div>
          </div>
        </div>
        
        <div className="mt-14 text-center">
          <h2 className="text-2xl font-bold text-white tracking-tight">Alex User</h2>
          <p className="text-primary-soft font-semibold text-sm mt-1 uppercase tracking-widest">Computer Science • 5th Sem</p>
          <p className="text-neutral-400 text-sm mt-3 max-w-xs mx-auto leading-relaxed">
            Full-stack student. Always looking for study buddies for DBMS and OS! 💻✨
          </p>
        </div>

        <div className="flex gap-4 mt-8 w-full">
          <div className="stat-box flex-1 glass-panel py-4 rounded-2xl flex flex-col items-center justify-center border-white/5 hover:border-white/20 transition-colors">
            <span className="text-2xl font-bold text-white">42</span>
            <span className="text-[10px] text-neutral-500 font-bold uppercase tracking-tighter">Connections</span>
          </div>
          <div className="stat-box flex-1 glass-panel py-4 rounded-2xl flex flex-col items-center justify-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/5 to-orange-500/5" />
            <span className="text-2xl font-bold text-yellow-500 group-hover:scale-110 transition-transform">850</span>
            <span className="text-[10px] text-neutral-500 font-bold uppercase tracking-tighter">Score</span>
          </div>
        </div>
      </div>

      {/* Badges */}
      <section>
        <h3 className="text-[10px] font-black text-neutral-500 uppercase tracking-[0.2em] mb-4 px-2">Academic Achievements</h3>
        <div className="flex gap-4 overflow-x-auto hide-scrollbar">
          {[
            { icon: Shield, color: 'text-blue-500', bg: 'bg-blue-500/10', title: 'Verified', sub: 'Active Student' },
            { icon: Star, color: 'text-yellow-500', bg: 'bg-yellow-500/10', title: 'Supporter', sub: 'Level 2' },
            { icon: BookOpen, color: 'text-green-500', bg: 'bg-green-500/10', title: 'Scholar', sub: '5 High Notes' },
          ].map((badge, i) => (
            <div key={i} className="achievement-card glass-card p-4 flex items-center gap-4 min-w-[170px] hover:scale-105">
              <div className={`w-12 h-12 rounded-2xl ${badge.bg} ${badge.color} flex items-center justify-center shrink-0`}>
                <badge.icon size={22} className="fill-current" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">{badge.title}</p>
                <p className="text-[10px] text-neutral-500 font-medium">{badge.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Menu Options */}
      <section className="glass-card overflow-hidden mt-2">
        <div className="flex flex-col">
          <button onClick={() => navigate('/admin')} className="menu-item flex items-center justify-between p-5 hover:bg-white/5 transition-all group border-b border-white/5">
            <div className="flex items-center gap-4 text-neutral-200">
              <div className="p-2 rounded-lg bg-neutral-800 text-neutral-400 group-hover:text-primary transition-colors">
                <LayoutDashboard size={20} />
              </div>
              <span className="font-medium">Admin Dashboard</span>
            </div>
            <ChevronRight size={18} className="text-neutral-600 group-hover:translate-x-1 transition-all" />
          </button>
          
          <button className="menu-item flex items-center justify-between p-5 hover:bg-white/5 transition-all group border-b border-white/5">
            <div className="flex items-center gap-4 text-neutral-200">
              <div className="p-2 rounded-lg bg-neutral-800 text-neutral-400 group-hover:text-blue-400 transition-colors">
                <Settings size={20} />
              </div>
              <span className="font-medium">Account Settings</span>
            </div>
            <ChevronRight size={18} className="text-neutral-600 group-hover:translate-x-1 transition-all" />
          </button>
          
          <button 
            onClick={handleLogout}
            className="menu-item flex items-center justify-between p-5 hover:bg-red-500/10 transition-all group"
          >
            <div className="flex items-center gap-4 text-red-400">
              <div className="p-2 rounded-lg bg-red-500/10 text-red-500 group-hover:rotate-12 transition-transform">
                <LogOut size={20} />
              </div>
              <span className="font-bold">Log Out</span>
            </div>
          </button>
        </div>
      </section>
    </div>
  );
};

export default Profile;
