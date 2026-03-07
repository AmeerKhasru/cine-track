import React from 'react';

const MovieDetail = ({ movie, onClose, handleAddToWishlist, wishlist = [] }) => {
  if (!movie) return null;

  const isAlreadyInWishlist = wishlist.some(item => item.id === movie.id);

  // মোডাল কন্টেন্টের ভেতরে ক্লিক করলে যাতে মোডাল বন্ধ না হয়, তার জন্য স্টপ প্রোপাগেশন
  const handleModalContentClick = (e) => {
    e.stopPropagation();
  };

  return (
    <div 
      onClick={onClose} // ১. বাইরের ব্যাকগ্রাউন্ডে ক্লিক করলে ক্লোজ হবে
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md transition-all duration-500 cursor-pointer"
    >
      {/* ২. মোডাল কন্টেইনার (এখানে ক্লিক করলে যাতে বন্ধ না হয় তার জন্য cursor-default এবং onClick stopPropagation) */}
      <div 
        onClick={handleModalContentClick}
        className="bg-slate-900 max-w-5xl w-full rounded-[3rem] overflow-hidden border border-white/10 flex flex-col md:flex-row relative shadow-[0_0_50px_rgba(0,0,0,0.5)] animate-in fade-in zoom-in duration-300 cursor-default"
      >
        
        {/* ক্লোজ বাটন */}
        <button 
          onClick={onClose} 
          className="btn btn-circle btn-sm absolute right-6 top-6 z-10 bg-black/40 border-none text-white hover:bg-error hover:scale-110 transition-all"
        >
          ✕
        </button>

        {/* বাম পাশ: পোস্টার */}
        <div className="w-full md:w-2/5 relative h-80 md:h-[600px] overflow-hidden">
          <img 
            src={movie.poster} 
            className="w-full h-full object-cover" 
            alt={movie.title} 
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-slate-900 hidden md:block"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent md:hidden"></div>
        </div>

        {/* ডান পাশ: ইনফো */}
        <div className="p-8 md:p-14 flex-1 flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-6">
            <span className="bg-primary/20 text-primary border border-primary/30 font-bold px-4 py-1 rounded-full uppercase tracking-widest text-[10px]">
              {movie.genre}
            </span>
            <div className="flex items-center gap-1 text-yellow-500 font-black text-sm">
              <span>★</span><span>{movie.rating}</span>
            </div>
          </div>

          <h2 className="text-4xl md:text-6xl font-black mb-4 uppercase italic tracking-tighter text-white leading-tight">
            {movie.title}
          </h2>

          <p className="text-gray-400 text-lg mb-10 leading-relaxed italic border-l-4 border-primary/40 pl-6">
            "{movie.description}"
          </p>

          <div className="flex flex-wrap gap-5">
            <button className="btn btn-primary btn-lg rounded-2xl px-12 font-black uppercase tracking-tight shadow-[0_0_20px_rgba(79,70,229,0.3)]">
              Play Now
            </button>

            <button 
              onClick={() => handleAddToWishlist(movie)}
              disabled={isAlreadyInWishlist}
              className={`relative overflow-hidden group flex items-center justify-center gap-3 px-8 py-4 rounded-2xl font-black uppercase tracking-tight transition-all duration-500 border-2
                ${isAlreadyInWishlist 
                  ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-500 cursor-not-allowed' 
                  : 'bg-transparent border-white/20 text-white hover:bg-white hover:text-black hover:border-white shadow-xl'
                }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill={isAlreadyInWishlist ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              <span>{isAlreadyInWishlist ? "In Watchlist" : "Add to Wishlist"}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;