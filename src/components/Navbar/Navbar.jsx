import React from 'react';

const Navbar = ({ wishlistCount = 0, wishlistItems = [] }) => {
  return (
    <div className="navbar bg-slate-900/80 sticky top-0 z-50 backdrop-blur-md px-4 md:px-12 border-b border-white/5">
      {/* ১. লোগো সেকশন */}
      <div className="flex-1">
        <a className="text-2xl font-black tracking-tighter italic text-white cursor-pointer select-none">
          CINE<span className="text-primary">TRACK</span>
        </a>
      </div>

      {/* ২. উইশলিস্ট এবং প্রোফাইল সেকশন */}
      <div className="flex-none gap-3">
        
        {/* উইশলিস্ট ড্রপডাউন */}
        <div className="dropdown dropdown-end">
          <div tabIndex={0} role="button" className="btn btn-ghost btn-circle hover:bg-white/5 transition-colors">
            <div className="indicator">
              {/* হার্ট আইকন */}
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="white">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              {/* উইশলিস্ট কাউন্ট ব্যাজ */}
              {wishlistCount > 0 && (
                <span className="badge badge-sm badge-primary indicator-item font-bold border-none">
                  {wishlistCount}
                </span>
              )}
            </div>
          </div>

          {/* ড্রপডাউন কন্টেন্ট কার্ড */}
          <div tabIndex={0} className="mt-3 z-[1] card card-compact dropdown-content w-72 bg-slate-800 shadow-2xl border border-white/10 rounded-2xl overflow-hidden">
            <div className="card-body p-4">
              <div className="flex justify-between items-center px-1">
                <span className="font-bold text-lg text-white">My Wishlist</span>
                <span className="text-xs text-gray-400 bg-white/5 px-2 py-1 rounded-md">{wishlistCount} Items</span>
              </div>
              
              <div className="divider my-1 opacity-10"></div>
              
              <ul className="max-h-64 overflow-y-auto space-y-1 py-2 custom-scrollbar">
                {wishlistItems.length > 0 ? (
                  wishlistItems.map((item) => (
                    <li key={item.id} className="flex items-center gap-3 p-2 hover:bg-white/5 rounded-xl transition-all group">
                      <img src={item.poster} className="w-12 h-14 object-cover rounded-lg shadow-lg border border-white/5" alt={item.title} />
                      <div className="flex-1 overflow-hidden">
                        <p className="text-sm font-bold text-gray-200 truncate group-hover:text-primary transition-colors">{item.title}</p>
                        <p className="text-[10px] text-gray-500 font-black uppercase tracking-wider">{item.genre}</p>
                      </div>
                    </li>
                  ))
                ) : (
                  <div className="text-center py-10">
                    <div className="text-3xl opacity-20 mb-2">🎬</div>
                    <p className="text-gray-500 text-sm italic">No movies saved yet</p>
                  </div>
                )}
              </ul>

              <div className="card-actions mt-2">
                <button className="btn btn-primary btn-sm btn-block rounded-xl font-bold uppercase tracking-tight shadow-lg shadow-primary/20">
                  Open Library
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ইউজার প্রোফাইল পিকচার */}
        <div className="dropdown dropdown-end">
          <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar border border-white/10 hover:border-primary/50 transition-all">
            <div className="w-10 rounded-full">
              <img alt="User" src="https://ui-avatars.com/api/?name=User&background=6366f1&color=fff" />
            </div>
          </div>
          {/* ইউজার মেনু (যদি প্রয়োজন হয়) */}
          <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow-2xl bg-slate-800 rounded-xl w-52 border border-white/10">
            <li><a className="text-gray-300 hover:text-white">Profile</a></li>
            <li><a className="text-gray-300 hover:text-white">Settings</a></li>
            <li><a className="text-red-400 hover:text-red-300">Logout</a></li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;