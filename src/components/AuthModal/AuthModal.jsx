import React, { useState } from 'react';

const AuthModal = ({ isOpen, onClose, onAuthSuccess }) => {
  const [isLoginView, setIsLoginView] = useState(true); // শুরুতে লগইন ভিউ দেখাবে
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    // এখানে ডায়নামিক ডাটা পাঠানো হচ্ছে
    onAuthSuccess({
      name: isLoginView ? (formData.email.split('@')[0]) : formData.name,
      email: formData.email,
      type: isLoginView ? 'Login' : 'Signup'
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-300">
      <div className="absolute inset-0" onClick={onClose}></div>

      <div className="bg-slate-900 w-full max-w-md rounded-[2.5rem] border border-white/10 p-8 md:p-10 relative z-10 shadow-2xl">
        
        <button onClick={onClose} className="absolute right-6 top-6 text-gray-500 hover:text-white transition-colors">✕</button>

        <div className="text-center mb-8">
          <h2 className="text-3xl font-black italic uppercase tracking-tighter text-white">
            {isLoginView ? 'Welcome ' : 'Join '} 
            <span className="text-primary">CineTrack</span>
          </h2>
          <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.2em] mt-2">
            {isLoginView ? 'Sign in to your account' : 'Create a new account'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* শুধু সাইন আপ এর সময় নাম দেখাবে */}
          {!isLoginView && (
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase text-gray-500 ml-2">Full Name</label>
              <input 
                required
                type="text" 
                className="w-full bg-slate-950 border border-white/5 rounded-2xl px-6 py-4 text-white focus:border-primary/50 outline-none transition-all"
                placeholder="Enter your name"
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
          )}

          <div className="space-y-1">
            <label className="text-[10px] font-bold uppercase text-gray-500 ml-2">Email Address</label>
            <input 
              required
              type="email" 
              className="w-full bg-slate-950 border border-white/5 rounded-2xl px-6 py-4 text-white focus:border-primary/50 outline-none transition-all"
              placeholder="name@mail.com"
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold uppercase text-gray-500 ml-2">Password</label>
            <input 
              required
              type="password" 
              className="w-full bg-slate-950 border border-white/5 rounded-2xl px-6 py-4 text-white focus:border-primary/50 outline-none transition-all"
              placeholder="••••••••"
              onChange={(e) => setFormData({...formData, password: e.target.value})}
            />
          </div>

          <button type="submit" className="w-full btn btn-primary btn-lg rounded-2xl font-black uppercase tracking-widest mt-4 shadow-lg shadow-primary/20">
            {isLoginView ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <div className="text-center mt-8">
          <button 
            onClick={() => setIsLoginView(!isLoginView)}
            className="text-gray-400 text-xs hover:text-primary transition-colors font-medium"
          >
            {isLoginView ? "Don't have an account? Sign Up" : "Already have an account? Sign In"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;