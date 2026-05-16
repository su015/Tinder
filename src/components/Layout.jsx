import React from 'react';
import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { Home, Compass, Heart, MessageCircle, User } from 'lucide-react';
import { motion } from 'framer-motion';

const Layout = () => {
  const location = useLocation();

  const navItems = [
    { path: '/feed', icon: Home, label: 'Home' },
    { path: '/explore', icon: Compass, label: 'Explore' },
    { path: '/matches', icon: Heart, label: 'Matches' },
    { path: '/inbox', icon: MessageCircle, label: 'Inbox' },
    { path: '/profile', icon: User, label: 'Profile' },
  ];

  return (
    <div className="flex flex-col h-screen w-full max-w-md mx-auto relative overflow-hidden bg-slate-900/50 shadow-2xl">
      {/* Top Header */}
      <header className="absolute top-0 w-full z-50 px-6 py-4 flex justify-between items-center glass-panel rounded-b-3xl">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-orange-500 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-primary/20">
            V
          </div>
          <h1 className="text-xl font-bold tracking-tight text-white">Campus</h1>
        </div>
        <div className="w-10 h-10 rounded-full bg-slate-800 border border-white/10 flex items-center justify-center overflow-hidden">
          <img src="https://ui-avatars.com/api/?name=User&background=0D8ABC&color=fff" alt="User" className="w-full h-full object-cover" />
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto overflow-x-hidden pt-20 pb-24 hide-scrollbar">
        <Outlet />
      </main>

      {/* Bottom Navigation */}
      <nav className="absolute bottom-6 left-6 right-6 z-50 glass-panel rounded-2xl px-6 py-4 flex justify-between items-center">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          
          return (
            <NavLink 
              key={item.path} 
              to={item.path}
              className="relative flex flex-col items-center p-2"
            >
              <Icon 
                size={24} 
                className={`transition-colors duration-300 z-10 ${isActive ? 'text-primary' : 'text-slate-400'}`} 
              />
              {isActive && (
                <motion.div
                  layoutId="bottom-nav-indicator"
                  className="absolute inset-0 bg-primary/10 rounded-xl -z-0"
                  initial={false}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
};

export default Layout;
