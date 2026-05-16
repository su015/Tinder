import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Camera, ChevronRight, Upload } from 'lucide-react';

const Auth = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  
  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
    exit: { opacity: 0, y: -50, transition: { duration: 0.4 } }
  };

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
    else navigate('/feed');
  };

  return (
    <div className="flex flex-col h-screen w-full max-w-md mx-auto relative overflow-hidden bg-slate-900 justify-center px-6">
      <div className="absolute top-10 left-6">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-orange-500 flex items-center justify-center text-white font-bold text-3xl shadow-lg shadow-primary/30">
          V
        </div>
      </div>
      
      <motion.div 
        key={step}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="w-full mt-10"
      >
        {step === 1 && (
          <div className="flex flex-col gap-6">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">Join Campus</h1>
              <p className="text-slate-400">Exclusive verified network for students.</p>
            </div>
            
            <div className="flex flex-col gap-4 mt-6">
              <input type="text" placeholder="Full Name" className="w-full glass-panel px-5 py-4 rounded-xl text-white placeholder:text-slate-500 outline-none focus:border-primary/50 transition-colors" />
              <input type="email" placeholder="College Email" className="w-full glass-panel px-5 py-4 rounded-xl text-white placeholder:text-slate-500 outline-none focus:border-primary/50 transition-colors" />
              <input type="text" placeholder="College Name" className="w-full glass-panel px-5 py-4 rounded-xl text-white placeholder:text-slate-500 outline-none focus:border-primary/50 transition-colors" />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="flex flex-col gap-6">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">Profile Details</h1>
              <p className="text-slate-400">Tell us a bit about your academics.</p>
            </div>
            
            <div className="flex flex-col gap-4 mt-6">
              <input type="text" placeholder="Department (e.g. Computer Science)" className="w-full glass-panel px-5 py-4 rounded-xl text-white placeholder:text-slate-500 outline-none focus:border-primary/50 transition-colors" />
              <input type="text" placeholder="Semester / Year" className="w-full glass-panel px-5 py-4 rounded-xl text-white placeholder:text-slate-500 outline-none focus:border-primary/50 transition-colors" />
              
              <div className="w-full aspect-video glass-panel rounded-xl mt-4 flex flex-col items-center justify-center border-dashed border-2 border-white/20 text-slate-400 gap-2 cursor-pointer hover:bg-slate-800/50 transition-colors">
                <Camera size={32} />
                <span>Upload Profile Picture</span>
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="flex flex-col gap-6">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">Verification</h1>
              <p className="text-slate-400">Upload your ID to keep the community safe.</p>
            </div>
            
            <div className="flex flex-col gap-4 mt-6">
              <div className="glass-panel p-5 rounded-xl border border-primary/30 bg-primary/5">
                <h3 className="text-primary font-medium mb-1">Why is this required?</h3>
                <p className="text-sm text-slate-300">To maintain trust, all users must prove they are active students. Admin approval takes ~24hrs.</p>
              </div>

              <div className="w-full h-48 glass-panel rounded-xl mt-4 flex flex-col items-center justify-center border-dashed border-2 border-white/20 text-slate-400 gap-2 cursor-pointer hover:bg-slate-800/50 transition-colors">
                <Upload size={32} />
                <span>Upload ID Card or Fee Receipt</span>
                <span className="text-xs text-slate-500">PDF, JPG, PNG (Max 5MB)</span>
              </div>
            </div>
          </div>
        )}

        <button 
          onClick={handleNext}
          className="w-full btn-primary mt-10 flex items-center justify-center gap-2 group"
        >
          {step === 3 ? 'Submit for Verification' : 'Continue'}
          {step !== 3 && <ChevronRight className="group-hover:translate-x-1 transition-transform" size={20} />}
        </button>
      </motion.div>
    </div>
  );
};

export default Auth;
