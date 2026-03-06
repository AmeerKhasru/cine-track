import React from 'react';

const MovieDetail = ({ movie, onClose, handleAddToWishlist }) => {
  if (!movie) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      {/* মোডাল কন্টেইনার */}
      <div className="relative w-full max-w-5xl bg-slate-900 rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl flex flex-col md:flex-row max-h-[90vh] overflow-y-auto">
        
        {/* ক্লোজ বাটন */}
        <button 
          onClick={onClose}
          className="absolute right-6 top-6 z-50 btn btn-circle btn-sm bg-black/50 border-none text-white hover:bg-primary transition-all"
        >
          ✕
        </button>

        {/* বাম পাশ: মুভি পোস্টার */}
        <div className="w-full md:w-2/5 h-[400px] md:h-auto relative">
          <img 
            src={movie.poster} 
            alt={movie.title} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
        </div>

        {/* ডান পাশ: মুভি ইনফো */}
        <div className="w-full md:w-3/5 p-8 md:p-12 flex flex-col justify-center">
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="badge badge-primary font-black px-4 py-3 rounded-full uppercase text-[10px] tracking-widest">
              {movie.genre}
            </span>
            <div className="flex items-center gap-1 bg-yellow-500/10 text-yellow-500 px-3 py-1 rounded-full border border-yellow-500/20 text-xs font-bold">
              ★ {movie.rating}
            </div>
            <span className="text-gray-500 font-bold text-xs uppercase tracking-widest">
              {movie.year} • {movie.duration}
            </span>
          </div>

          <h2 className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight italic uppercase tracking-tighter">
            {movie.title}
          </h2>

          <p className="text-gray-400 text-lg leading-relaxed mb-10 italic">
            "{movie.description}"
          </p>

          <div className="flex flex-wrap gap-4">
            <button className="btn btn-primary btn-lg rounded-2xl px-10 font-bold shadow-xl shadow-primary/20">
              Watch Trailer
            </button>
            <button 
              onClick={() => {
                handleAddToWishlist(movie);
                onClose(); // অ্যাড করার পর মোডাল বন্ধ করতে চাইলে
              }}
              className="btn btn-outline btn-lg border-white/10 text-white rounded-2xl px-8 hover:bg-white hover:text-black transition-all"
            >
              Add to Wishlist
            </button>
          </div>
        </div>
      </div>

      {/* মোডালের বাইরে ক্লিক করলে বন্ধ হবে */}
      <div className="absolute inset-0 -z-10" onClick={onClose}></div>
    </div>
  );
};

export default MovieDetail;