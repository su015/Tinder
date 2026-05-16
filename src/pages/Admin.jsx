import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Shield, Users, FileText, Check, X, AlertTriangle, Activity } from 'lucide-react';
import gsap from 'gsap';

const Admin = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".admin-card", {
        opacity: 0,
        y: 30,
        stagger: 0.1,
        duration: 0.8,
        ease: "power3.out"
      });
      
      gsap.from(".admin-stat", {
        scale: 0.8,
        opacity: 0,
        stagger: 0.1,
        duration: 1,
        delay: 0.4,
        ease: "back.out(1.7)"
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const stats = [
    { label: 'Total Students', value: '2,840', icon: Users, color: 'text-blue-400' },
    { label: 'Pending Docs', value: '14', icon: FileText, color: 'text-yellow-400' },
    { label: 'Reports', value: '3', icon: AlertTriangle, color: 'text-red-400' },
    { label: 'Active Now', value: '456', icon: Activity, color: 'text-green-400' },
  ];

  const pendingUsers = [
    { id: 1, name: "Daniel K.", dept: "Physics", doc: "ID_Card.jpg", time: "10m ago" },
    { id: 2, name: "Sophia R.", dept: "Math", doc: "Fee_Receipt.pdf", time: "25m ago" },
    { id: 3, name: "Liam M.", dept: "CS", doc: "ID_Card.png", time: "1h ago" },
  ];

  return (
    <div ref={containerRef} className="px-4 pb-6 flex flex-col gap-6">
      <div className="flex items-center gap-3 mb-2">
        <div className="p-3 rounded-2xl bg-primary/10 text-primary">
          <Shield size={24} />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white">Admin Control</h2>
          <p className="text-neutral-400 text-sm">Manage campus safety and verification</p>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className="admin-stat glass-card p-4 flex flex-col gap-2 relative overflow-hidden group">
            <div className={`absolute -right-2 -top-2 opacity-10 group-hover:opacity-20 transition-opacity`}>
              <stat.icon size={64} />
            </div>
            <stat.icon className={stat.color} size={20} />
            <h4 className="text-2xl font-bold text-white">{stat.value}</h4>
            <p className="text-xs text-neutral-400 font-medium">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Pending Approvals */}
      <section className="flex flex-col gap-4">
        <h3 className="text-sm font-bold text-neutral-500 uppercase tracking-widest px-2">Verification Queue</h3>
        <div className="flex flex-col gap-3">
          {pendingUsers.map((user) => (
            <div key={user.id} className="admin-card glass-card p-4 flex items-center justify-between border-l-4 border-yellow-500/50">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-neutral-800 border border-white/10 flex items-center justify-center text-white font-bold">
                  {user.name[0]}
                </div>
                <div>
                  <h4 className="font-semibold text-white text-sm">{user.name}</h4>
                  <p className="text-[10px] text-neutral-400">{user.dept} • {user.time}</p>
                </div>
              </div>
              
              <div className="flex gap-2">
                <button className="p-2 rounded-xl bg-green-500/10 text-green-500 hover:bg-green-500 hover:text-white transition-all shadow-lg shadow-green-500/5">
                  <Check size={18} />
                </button>
                <button className="p-2 rounded-xl bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all shadow-lg shadow-red-500/5">
                  <X size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Recent Reports */}
      <section className="admin-card glass-card p-5 border-l-4 border-red-500/50">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <AlertTriangle size={16} className="text-red-500" /> Active Reports
          </h3>
          <span className="text-[10px] bg-red-500/20 text-red-500 px-2 py-0.5 rounded-full font-bold">Priority</span>
        </div>
        <p className="text-xs text-neutral-400 leading-relaxed">
          "Spam detected in Semester 3 Group Chat. Automated system flagged 3 messages from user @troll_123."
        </p>
        <button className="mt-4 w-full py-2 bg-white/5 rounded-xl text-xs font-bold hover:bg-white/10 transition-colors">
          View All Reports
        </button>
      </section>
    </div>
  );
};

export default Admin;
