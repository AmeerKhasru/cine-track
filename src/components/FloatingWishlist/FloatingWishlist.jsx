import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const FloatingWishlist = ({ count }) => {
  const location = useLocation();

  // যদি উইশলিস্ট পেজে থাকে বা কাউন্ট ০ হয়, তবে দেখাবে না
  if (location.pathname === '/wishlist' || count === 0) return null;

  return (
    <Link 
      to="/wishlist" 
      className="fixed left-6 top-1/2 -translate-y-1/2 z-[70] group flex items-center gap-3 bg-slate-900/90 backdrop-blur-2xl border border-white/10 p-4 rounded-full shadow-[0_0_40px_rgba(0,0,0,0.7)] hover:border-primary/50 transition-all duration-500 hover:scale-110"
    >
      <div className="relative">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
        <span className="absolute -top-3 -right-3 bg-red-600 text-white text-[10px] font-black h-6 w-6 flex items-center justify-center rounded-full border-2 border-slate-950 animate-pulse">
          {count}
        </span>
      </div>
      <span className="max-w-0 overflow-hidden group-hover:max-w-[100px] transition-all duration-500 text-xs font-black uppercase tracking-widest text-white whitespace-nowrap">
        My List
      </span>
    </Link>
  );
};

export default FloatingWishlist;