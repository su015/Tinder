import React, { useEffect, useRef } from 'react';
import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { Home, Compass, Heart, MessageCircle, User, Bell, Search } from 'lucide-react';
import { motion } from 'framer-motion';
import gsap from 'gsap';

const Layout = () => {
  const location = useLocation();
  const headerRef = useRef(null);
  const navRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headerRef.current, {
        y: -100,
        opacity: 0,
        duration: 1,
        ease: "power4.out"
      });
      
      gsap.from(navRef.current, {
        y: 100,
        opacity: 0,
        duration: 1,
        delay: 0.5,
        ease: "power4.out"
      });
    });
    return () => ctx.revert();
  }, []);

  const navItems = [
    { path: '/feed', icon: Home, label: 'Home' },
    { path: '/explore', icon: Compass, label: 'Explore' },
    { path: '/matches', icon: Heart, label: 'Matches' },
    { path: '/inbox', icon: MessageCircle, label: 'Inbox' },
    { path: '/profile', icon: User, label: 'Profile' },
  ];

  return (
    <div className="flex flex-col h-screen w-full max-w-md mx-auto relative overflow-hidden bg-dark-bg shadow-2xl">
      {/* Background soft glow */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Top Header */}
      <header ref={headerRef} className="absolute top-0 w-full z-50 px-6 py-4 flex justify-between items-center glass-panel border-b border-white/5 rounded-b-[32px]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-primary to-primary-soft flex items-center justify-center text-white font-black text-2xl shadow-xl shadow-primary/10 rotate-3 hover:rotate-0 transition-transform">
            V
          </div>
          <div>
            <h1 className="text-lg font-black tracking-tight text-white leading-none">CAMPUS</h1>
            <p className="text-[10px] text-primary font-bold tracking-widest uppercase mt-0.5">Verified</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-neutral-400 hover:text-white transition-colors">
            <Bell size={20} />
          </button>
          <div className="w-10 h-10 rounded-2xl bg-dark-card border border-primary/20 p-[1px] shadow-lg shadow-primary/5">
            <img src="https://ui-avatars.com/api/?name=User&background=121212&color=fff" alt="User" className="w-full h-full object-cover rounded-[14px]" />
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto overflow-x-hidden pt-28 pb-36 hide-scrollbar relative z-10 w-full">
        <Outlet />
      </main>

      {/* Bottom Navigation */}
      <div ref={navRef} className="absolute bottom-8 left-6 right-6 z-50">
        <nav className="glass-panel rounded-[32px] px-4 py-4 flex justify-between items-center border border-white/10 shadow-2xl">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            
            return (
              <NavLink 
                key={item.path} 
                to={item.path}
                className="relative flex flex-col items-center group px-3 py-2"
              >
                <div className={`relative z-10 transition-all duration-500 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`}>
                  <Icon 
                    size={24} 
                    className={`transition-colors duration-300 ${isActive ? 'text-primary' : 'text-neutral-500'}`} 
                    strokeWidth={isActive ? 2.5 : 2}
                  />
                </div>
                {isActive && (
                  <motion.div
                    layoutId="nav-glow"
                    className="absolute inset-0 bg-primary/10 rounded-2xl blur-md"
                    initial={false}
                  />
                )}
                {isActive && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute bottom-[-6px] w-1 h-1 bg-primary rounded-full"
                    initial={false}
                  />
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>
    </div>
  );
};

export default Layout;
