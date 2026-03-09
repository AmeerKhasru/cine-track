import React, { useState } from 'react';

const SignUpModal = ({ isOpen, onClose, onSignUp }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    // সফল সাইন আপের পর ইউজার ডাটা পাঠানো
    onSignUp({ name: formData.name, email: formData.email });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
      {/* ক্লিক আউটসাইড টু ক্লোজ এর জন্য ব্যাকগ্রাউন্ডে ক্লিক */}
      <div className="absolute inset-0" onClick={onClose}></div>

      <div className="bg-slate-900 w-full max-w-md rounded-[2.5rem] border border-white/10 p-8 md:p-10 relative z-10 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
        
        {/* ক্লোজ বাটন */}
        <button onClick={onClose} className="absolute right-6 top-6 text-gray-500 hover:text-white transition-colors">
          ✕
        </button>

        <div className="text-center mb-8">
          <h2 className="text-3xl font-black italic uppercase tracking-tighter text-white">
            Join <span className="text-primary">CineTrack</span>
          </h2>
          <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mt-2">Create your account for free</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* নাম ইনপুট */}
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 ml-2">Full Name</label>
            <input 
              required
              type="text" 
              className="w-full bg-slate-950 border border-white/5 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-primary/50 transition-all"
              placeholder="John Doe"
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>

          {/* ইমেইল ইনপুট */}
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 ml-2">Email Address</label>
            <input 
              required
              type="email" 
              className="w-full bg-slate-950 border border-white/5 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-primary/50 transition-all"
              placeholder="alex@example.com"
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>

          {/* পাসওয়ার্ড ইনপুট */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 ml-2">Password</label>
              <input 
                required
                type="password" 
                className="w-full bg-slate-950 border border-white/5 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-primary/50 transition-all text-sm"
                placeholder="••••••••"
                onChange={(e) => setFormData({...formData, password: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 ml-2">Confirm</label>
              <input 
                required
                type="password" 
                className="w-full bg-slate-950 border border-white/5 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-primary/50 transition-all text-sm"
                placeholder="••••••••"
                onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
              />
            </div>
          </div>

          <button 
            type="submit" 
            className="w-full btn btn-primary btn-lg rounded-2xl font-black uppercase tracking-tighter shadow-lg shadow-primary/20 mt-4"
          >
            Create Account
          </button>
        </form>

        <p className="text-center text-gray-500 text-xs mt-8">
          Already have an account? <span className="text-primary font-bold cursor-pointer hover:underline">Sign In</span>
        </p>
      </div>
    </div>
  );
};

export default SignUpModal;