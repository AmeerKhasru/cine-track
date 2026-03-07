import React from 'react';

const MovieDetail = ({ movie, onClose, handleAddToWishlist, wishlist = [] }) => {
  // চেক করা হচ্ছে মুভিটি অলরেডি উইশলিস্টে আছে কি না
  const isAlreadyInWishlist = wishlist.some(item => item.id === movie.id);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/95 backdrop-blur-sm transition-all">
      {/* মোডাল কন্টেইনার */}
      <div className="bg-slate-900 max-w-5xl w-full rounded-[3rem] overflow-hidden border border-white/10 flex flex-col md:flex-row relative shadow-2xl animate-in fade-in zoom-in duration-300">
        
        {/* ক্লোজ বাটন */}
        <button 
          onClick={onClose} 
          className="btn btn-circle btn-sm absolute right-6 top-6 z-10 bg-black/50 border-none text-white hover:bg-error transition-colors"
        >
          ✕
        </button>

        {/* মুভি পোস্টার (বাম পাশ) */}
        <div className="w-full md:w-2/5 relative h-80 md:h-[550px]">
          <img 
            src={movie.poster} 
            className="w-full h-full object-cover" 
            alt={movie.title} 
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-slate-900 hidden md:block"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent md:hidden"></div>
        </div>

        {/* মুভি ডিটেইলস (ডান পাশ) */}
        <div className="p-8 md:p-14 flex-1 flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-6">
            <span className="badge badge-primary font-bold px-4 py-3 rounded-lg uppercase tracking-widest text-[10px]">
              {movie.genre}
            </span>
            <span className="text-yellow-500 font-black text-sm">
              ★ {movie.rating}
            </span>
          </div>

          <h2 className="text-4xl md:text-6xl font-black mb-4 uppercase italic tracking-tighter text-white leading-none">
            {movie.title}
          </h2>

          <p className="text-gray-400 font-bold mb-8 flex gap-4 text-sm">
            <span>{movie.year}</span>
            <span className="opacity-20">|</span>
            <span>{movie.duration}</span>
            <span className="opacity-20">|</span>
            <span className="text-primary uppercase tracking-widest">Ultra HD</span>
          </p>

          <p className="text-gray-300 text-lg md:text-xl mb-10 leading-relaxed italic opacity-80 border-l-4 border-primary pl-6">
            "{movie.description}"
          </p>

          {/* অ্যাকশন বাটনসমূহ */}
          <div className="flex flex-wrap gap-4">
            <button className="btn btn-primary btn-lg rounded-2xl px-10 font-black uppercase tracking-tight shadow-lg shadow-primary/20 hover:scale-105 transition-transform">
              Play Now
            </button>

            {/* আপডেট করা 'Add to Wishlist' বাটন */}
            <button 
              onClick={() => handleAddToWishlist(movie)}
              disabled={isAlreadyInWishlist}
              className={`btn btn-lg rounded-2xl px-8 font-bold uppercase tracking-tight transition-all
                ${isAlreadyInWishlist 
                  ? 'btn-disabled bg-white/10 text-gray-500' 
                  : 'btn-outline border-white/20 text-white hover:bg-white hover:text-black hover:border-white'
                }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill={isAlreadyInWishlist ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              {isAlreadyInWishlist ? "In Wishlist" : "Add to Wishlist"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;