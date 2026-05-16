import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Camera, ChevronRight, Upload, ShieldCheck, GraduationCap, UserPlus } from 'lucide-react';
import gsap from 'gsap';

const Auth = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const authRef = useRef(null);
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".auth-header", {
        opacity: 0,
        y: -30,
        duration: 1,
        ease: "power4.out"
      });
    }, authRef);
    return () => ctx.revert();
  }, []);

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
    else navigate('/feed');
  };

  return (
    <div ref={authRef} className="flex flex-col h-screen w-full max-w-md mx-auto relative overflow-hidden bg-dark-bg justify-center px-8">
      {/* Background soft glow */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-blue-500/10 blur-[140px] pointer-events-none" />

      <div className="auth-header absolute top-12 left-8 flex items-center gap-3">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-orange-500 flex items-center justify-center text-white font-black text-3xl shadow-2xl shadow-primary/30">
          V
        </div>
        <div>
          <h1 className="text-xl font-black text-white tracking-tighter leading-none">CAMPUS</h1>
          <p className="text-[10px] text-primary font-bold tracking-widest uppercase mt-0.5">Verified Only</p>
        </div>
      </div>
      
      <AnimatePresence mode="wait">
        <motion.div 
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.5, ease: "anticipate" }}
          className="w-full"
        >
          {step === 1 && (
            <div className="flex flex-col gap-8">
              <div>
                <h1 className="text-4xl font-black text-white mb-3 tracking-tight">Create Account</h1>
                <p className="text-neutral-400 font-medium">Join the exclusive network for your college.</p>
              </div>
              
              <div className="flex flex-col gap-4">
                <div className="relative group">
                  <UserPlus className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500 group-focus-within:text-primary transition-colors" size={20} />
                  <input type="text" placeholder="Full Name" className="w-full glass-panel pl-12 pr-5 py-5 rounded-2xl text-white placeholder:text-neutral-600 outline-none focus:border-primary/50 transition-all shadow-xl bg-white/[0.03]" />
                </div>
                <div className="relative group">
                  <GraduationCap className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500 group-focus-within:text-primary transition-colors" size={20} />
                  <input type="email" placeholder="College Email (@edu)" className="w-full glass-panel pl-12 pr-5 py-5 rounded-2xl text-white placeholder:text-neutral-600 outline-none focus:border-primary/50 transition-all shadow-xl bg-white/[0.03]" />
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="flex flex-col gap-8">
              <div>
                <h1 className="text-4xl font-black text-white mb-3 tracking-tight">Profile Setup</h1>
                <p className="text-neutral-400 font-medium">Let your peers know who you are.</p>
              </div>
              
              <div className="flex flex-col gap-4">
                <input type="text" placeholder="Department (e.g. Computer Science)" className="w-full glass-panel px-6 py-5 rounded-2xl text-white placeholder:text-neutral-600 outline-none focus:border-primary/50 transition-all shadow-xl bg-white/[0.03]" />
                <input type="text" placeholder="Semester / Year" className="w-full glass-panel px-6 py-5 rounded-2xl text-white placeholder:text-neutral-600 outline-none focus:border-primary/50 transition-all shadow-xl bg-white/[0.03]" />
                
                <div className="w-full aspect-[2/1] glass-panel rounded-2xl mt-2 flex flex-col items-center justify-center border-dashed border-2 border-white/10 text-neutral-500 gap-3 cursor-pointer hover:bg-white/[0.05] transition-all group">
                  <div className="p-3 rounded-full bg-white/5 group-hover:scale-110 transition-transform">
                    <Camera size={28} />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-widest">Select Profile Photo</span>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="flex flex-col gap-8">
              <div>
                <h1 className="text-4xl font-black text-white mb-3 tracking-tight">Trust Check</h1>
                <p className="text-neutral-400 font-medium">Verify your student status to gain access.</p>
              </div>
              
              <div className="flex flex-col gap-4">
                <div className="glass-panel p-5 rounded-2xl border border-primary/20 bg-primary/5 flex gap-4 items-start">
                  <ShieldCheck className="text-primary shrink-0" size={24} />
                  <p className="text-xs text-neutral-300 font-medium leading-relaxed">
                    To keep this community private and safe, we manually verify every student. Admin approval usually takes ~24 hours.
                  </p>
                </div>

                <div className="w-full h-44 glass-panel rounded-2xl mt-2 flex flex-col items-center justify-center border-dashed border-2 border-white/10 text-neutral-500 gap-3 cursor-pointer hover:bg-white/[0.05] transition-all group">
                  <div className="p-3 rounded-full bg-white/5 group-hover:scale-110 transition-transform">
                    <Upload size={28} />
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-xs font-bold uppercase tracking-widest">Upload ID Card</span>
                    <span className="text-[10px] text-neutral-600 mt-1 font-bold">PDF, JPG, or PNG (MAX 5MB)</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          <button 
            onClick={handleNext}
            className="w-full btn-primary mt-12 flex items-center justify-center gap-3 group relative overflow-hidden"
          >
            <span className="relative z-10 font-black uppercase tracking-widest text-sm">
              {step === 3 ? 'Request Verification' : 'Next Step'}
            </span>
            {step !== 3 && <ChevronRight className="group-hover:translate-x-1 transition-transform relative z-10" size={20} />}
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
          </button>
        </motion.div>
      </AnimatePresence>

      <div className="absolute bottom-12 left-0 right-0 flex justify-center gap-2">
        {[1, 2, 3].map((s) => (
          <div 
            key={s} 
            className={`h-1.5 rounded-full transition-all duration-500 ${step === s ? 'w-8 bg-primary shadow-lg shadow-primary/20' : 'w-2 bg-neutral-800'}`} 
          />
        ))}
      </div>
    </div>
  );
};

export default Auth;
