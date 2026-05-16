import React from 'react';
import { motion } from 'framer-motion';
import { Settings, Shield, Award, BookOpen, Star } from 'lucide-react';

const Profile = () => {
  return (
    <div className="px-4 pb-6 flex flex-col gap-6">
      {/* Profile Header */}
      <div className="glass-card p-6 flex flex-col items-center relative mt-8">
        <div className="absolute -top-10">
          <div className="relative">
            <img 
              src="https://ui-avatars.com/api/?name=User&background=0D8ABC&color=fff&size=200" 
              alt="User" 
              className="w-24 h-24 rounded-full border-4 border-slate-900 object-cover" 
            />
            <div className="absolute bottom-0 right-0 w-6 h-6 bg-blue-500 rounded-full border-2 border-slate-900 flex items-center justify-center text-white">
              <Shield size={12} className="fill-current" />
            </div>
          </div>
        </div>
        
        <div className="mt-14 text-center">
          <h2 className="text-2xl font-bold text-white flex items-center justify-center gap-2">
            Alex User
          </h2>
          <p className="text-primary font-medium text-sm mt-1">Computer Science, 5th Sem</p>
          <p className="text-slate-400 text-sm mt-2 max-w-xs mx-auto">
            React developer & UI designer. Always looking for study buddies for DBMS and OS!
          </p>
        </div>

        <div className="flex gap-4 mt-6 w-full">
          <div className="flex-1 glass-panel py-3 rounded-xl flex flex-col items-center justify-center">
            <span className="text-2xl font-bold text-white">42</span>
            <span className="text-xs text-slate-400">Connections</span>
          </div>
          <div className="flex-1 glass-panel py-3 rounded-xl flex flex-col items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 to-orange-500/10" />
            <span className="text-2xl font-bold text-yellow-500">850</span>
            <span className="text-xs text-slate-400">Score</span>
          </div>
        </div>
      </div>

      {/* Badges */}
      <section>
        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3 px-2">Achievements</h3>
        <div className="flex gap-3 overflow-x-auto hide-scrollbar">
          <div className="glass-card p-3 flex items-center gap-3 min-w-[150px]">
            <div className="w-10 h-10 rounded-full bg-blue-500/20 text-blue-500 flex items-center justify-center">
              <Shield size={20} className="fill-current" />
            </div>
            <div>
              <p className="text-sm font-bold text-white">Verified</p>
              <p className="text-[10px] text-slate-400">Student</p>
            </div>
          </div>
          <div className="glass-card p-3 flex items-center gap-3 min-w-[150px]">
            <div className="w-10 h-10 rounded-full bg-yellow-500/20 text-yellow-500 flex items-center justify-center">
              <Star size={20} className="fill-current" />
            </div>
            <div>
              <p className="text-sm font-bold text-white">Supporter</p>
              <p className="text-[10px] text-slate-400">Level 2</p>
            </div>
          </div>
          <div className="glass-card p-3 flex items-center gap-3 min-w-[150px]">
            <div className="w-10 h-10 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center">
              <BookOpen size={20} className="fill-current" />
            </div>
            <div>
              <p className="text-sm font-bold text-white">Scholar</p>
              <p className="text-[10px] text-slate-400">5 Notes</p>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Options */}
      <section className="glass-card overflow-hidden">
        <div className="flex flex-col">
          <button className="flex items-center justify-between p-4 hover:bg-white/5 transition-colors border-b border-white/5">
            <div className="flex items-center gap-3 text-slate-200">
              <Settings size={20} className="text-slate-400" /> Settings
            </div>
          </button>
          <button className="flex items-center justify-between p-4 hover:bg-white/5 transition-colors border-b border-white/5">
            <div className="flex items-center gap-3 text-slate-200">
              <Award size={20} className="text-slate-400" /> Admin Dashboard (Preview)
            </div>
          </button>
          <button className="flex items-center justify-between p-4 hover:bg-white/5 transition-colors text-red-400">
            Log Out
          </button>
        </div>
      </section>
    </div>
  );
};

export default Profile;
