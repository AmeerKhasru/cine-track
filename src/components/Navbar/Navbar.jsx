import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = ({ wishlistCount, user, onSignInClick, onSignUpClick, onLogout }) => {
  const location = useLocation();

  return (
    <nav className="navbar bg-slate-950/80 sticky top-0 z-50 backdrop-blur-xl px-4 md:px-8 border-b border-white/5 h-20">
      {/* ১. লোগো সেকশন */}
      <div className="flex-1">
        <Link to="/" className="group flex items-center gap-1">
          <div className="bg-primary p-1.5 rounded-lg group-hover:rotate-12 transition-transform duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-black" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19.649 17.427l.699 2.228-.46.345-2.308-1.437L15.273 20l-.461-.345.699-2.228-2.311-1.438h2.854l.7-2.228.7 2.228h2.854l-2.31 1.438zM24 0v24H0V0h24zM16 11l-3.236-1.742L10 11l.618-3.582L8 4.818l3.582-.52L13 1l1.418 3.298 3.582.52-2.618 2.6L16 11z"/>
            </svg>
          </div>
          <span className="text-2xl font-black italic tracking-tighter text-white">
            CINE<span className="text-primary">TRACK</span>
          </span>
        </Link>
      </div>

      {/* ২. অ্যাকশন সেকশন (উইশলিস্ট এবং অ্যাকাউন্ট) */}
      <div className="flex-none flex items-center gap-3 md:gap-6">
        
        {/* উইশলিস্ট আইকন */}
        <Link 
          to="/wishlist" 
          className={`btn btn-ghost btn-circle relative group transition-all ${location.pathname === '/wishlist' ? 'bg-primary/10' : ''}`}
        >
          <div className="indicator">
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className={`h-6 w-6 transition-all duration-300 ${location.pathname === '/wishlist' ? 'text-primary' : 'text-gray-400 group-hover:text-primary'}`} 
              fill={location.pathname === '/wishlist' ? "currentColor" : "none"} 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            {wishlistCount > 0 && (
              <span className="badge badge-sm badge-primary indicator-item border-none font-bold animate-pulse shadow-lg shadow-primary/40">
                {wishlistCount}
              </span>
            )}
          </div>
        </Link>

        {/* ৩. ইউজার অথেনটিকেশন (লগইন স্ট্যাটাস অনুযায়ী) */}
        {user ? (
          <div className="dropdown dropdown-end">
            <label tabIndex={0} className="btn btn-ghost btn-circle avatar online placeholder">
              <div className="w-10 rounded-full border-2 border-primary ring ring-primary ring-offset-base-100 ring-offset-2 overflow-hidden shadow-xl">
                <img src={user.avatar} alt="Profile" />
              </div>
            </label>
            <ul tabIndex={0} className="mt-4 z-[100] p-3 shadow-2xl menu menu-sm dropdown-content bg-slate-900 rounded-[1.5rem] w-60 border border-white/10 backdrop-blur-2xl">
              <div className="px-4 py-3 border-b border-white/5 mb-2">
                <p className="text-[10px] font-black uppercase tracking-widest text-gray-500">Welcome Back</p>
                <p className="font-bold text-white truncate text-sm">{user.name}</p>
              </div>
              <li className="hover:bg-primary/10 rounded-lg transition-colors">
                <Link to="/profile" className="py-2 text-gray-300">My Profile</Link>
              </li>
              <li className="hover:bg-primary/10 rounded-lg transition-colors">
                <Link to="/settings" className="py-2 text-gray-300">Settings</Link>
              </li>
              <div className="divider my-1 opacity-10"></div>
              <li>
                <button 
                  onClick={onLogout} 
                  className="bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white font-bold py-2 rounded-lg transition-all duration-300"
                >
                  Logout Account
                </button>
              </li>
            </ul>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            {/* Sign Up - Solid Primary Button */}
            <button 
              onClick={onSignUpClick}
              className="btn btn-primary btn-sm md:btn-md h-auto min-h-0 py-2.5 rounded-xl px-6 font-black uppercase tracking-tighter shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all"
            >
              Sign Up
            </button>

            {/* Sign In - Outline/Ghost Button */}
            <button 
              onClick={onSignInClick}
              className="btn btn-ghost btn-sm md:btn-md h-auto min-h-0 py-2.5 rounded-xl px-6 font-bold uppercase tracking-tighter text-gray-400 hover:text-white hover:bg-white/5 transition-all"
            >
              Sign In
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;