import React from 'react';
import { Link } from 'react-router-dom';

// wishlistItems = [] দেওয়া হয়েছে যাতে কোনো কারণে ডাটা না আসলে এরর না দেয়
const Navbar = ({ wishlistCount, wishlistItems = [] }) => (
  <nav className="navbar bg-slate-900/80 sticky top-0 z-50 backdrop-blur-md px-6 border-b border-white/5">
    <div className="flex-1">
      <Link to="/" className="text-2xl font-black italic tracking-tighter text-white">
        CINE<span className="text-primary">TRACK</span>
      </Link>
    </div>
    
    <div className="flex-none gap-4">
      <div className="dropdown dropdown-end">
        <label tabIndex={0} className="btn btn-ghost btn-circle">
          <div className="indicator">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            {wishlistCount > 0 && (
              <span className="badge badge-sm badge-primary indicator-item animate-pulse">
                {wishlistCount}
              </span>
            )}
          </div>
        </label>
        
        {/* ড্রপডাউন কন্টেন্ট */}
        <div tabIndex={0} className="mt-3 z-[1] card card-compact dropdown-content w-64 bg-slate-800 shadow-xl border border-white/10">
          <div className="card-body">
            <span className="font-bold text-lg text-white">{wishlistCount} Saved Movies</span>
            
            <div className="max-h-60 overflow-y-auto custom-scrollbar">
              {/* Optional Chaining (?.) ব্যবহার করা হয়েছে সেফটির জন্য */}
              {wishlistItems?.length > 0 ? (
                wishlistItems.map(item => (
                  <div key={item.id} className="flex gap-3 mb-3 items-center hover:bg-white/5 p-1 rounded transition-colors group">
                    <img src={item.poster} className="w-10 h-12 object-cover rounded shadow-md" alt={item.title} />
                    <div className="flex flex-col overflow-hidden">
                      <span className="text-xs font-bold text-white truncate group-hover:text-primary transition-colors">
                        {item.title}
                      </span>
                      <span className="text-[10px] text-gray-500">{item.year}</span>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-center py-4 text-gray-500 italic text-xs">Your list is empty</p>
              )}
            </div>
            
            <Link to="/wishlist" className="btn btn-primary btn-sm btn-block mt-2 font-black uppercase tracking-tighter">
              Go to Wishlist
            </Link>
          </div>
        </div>
      </div>
    </div>
  </nav>
);

export default Navbar;