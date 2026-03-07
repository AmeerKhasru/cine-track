import React, { useState } from 'react';

const Movies = ({ movies, searchQuery, filterGenre, handleAddToWishlist, setSelectedMovie }) => {
  // ১. স্টেট: পেজ কি এক্সপ্যান্ডেড নাকি লিমিটেড?
  const [isExpanded, setIsExpanded] = useState(false);

  // ২. ফিল্টারিং লজিক (সার্চ এবং জেনার অনুযায়ী)
  const filteredMovies = movies.filter((movie) => {
    const matchesSearch = movie.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGenre = filterGenre === "All" || movie.genre === filterGenre;
    return matchesSearch && matchesGenre;
  });

  // ৩. কতগুলো মুভি দেখাবে তার লিমিট সেট করা
  // যদি ইউজার সার্চ করে, তবে সব দেখাবে। নাহলে শুরুতে ৮টি দেখাবে।
  const displayLimit = 8;
  const moviesToDisplay = (isExpanded || searchQuery) 
    ? filteredMovies 
    : filteredMovies.slice(0, displayLimit);

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      {/* হেডার সেকশন */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-12">
        <div>
          <h2 className="text-3xl font-black italic uppercase text-white tracking-tighter">
            Explore <span className="text-primary">Movies</span>
          </h2>
          <p className="text-gray-500 text-sm font-medium mt-1 uppercase tracking-widest">
            {filteredMovies.length} Titles Found
          </p>
        </div>
        
        {/* ভিউ অল বাটন (সার্চ না চললে দেখাবে) */}
        {!searchQuery && filteredMovies.length > displayLimit && (
          <button 
            onClick={() => setIsExpanded(!isExpanded)}
            className="group flex items-center gap-2 text-primary font-black uppercase italic tracking-tighter hover:text-white transition-colors"
          >
            {isExpanded ? "Show Less" : "View All Library"}
            <span className={`transform transition-transform duration-300 ${isExpanded ? 'rotate-180' : 'group-hover:translate-x-1'}`}>
              {isExpanded ? "↑" : "→"}
            </span>
          </button>
        )}
      </div>

      {/* মুভি গ্রিড */}
      {moviesToDisplay.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {moviesToDisplay.map((movie) => (
            <div 
              key={movie.id} 
              className="group relative bg-slate-900 rounded-[2rem] overflow-hidden border border-white/5 hover:border-primary/50 transition-all duration-500 shadow-2xl"
            >
              {/* উইশলিস্ট বাটন */}
              <button 
                onClick={(e) => { e.stopPropagation(); handleAddToWishlist(movie); }}
                className="absolute top-4 right-4 z-20 p-3 rounded-full bg-black/60 backdrop-blur-md text-white hover:bg-primary hover:scale-110 transition-all opacity-0 group-hover:opacity-100"
              >
                ♥
              </button>

              {/* পোস্টার ইমেজ */}
              <div 
                className="aspect-[2/3] overflow-hidden cursor-pointer"
                onClick={() => setSelectedMovie(movie)}
              >
                <img 
                  src={movie.poster} 
                  alt={movie.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100"
                />
              </div>

              {/* মুভি ইনফো */}
              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-white font-bold text-lg leading-tight truncate pr-2">
                    {movie.title}
                  </h3>
                  <span className="text-yellow-500 font-black text-xs">★{movie.rating}</span>
                </div>
                <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest">
                  {movie.genre} • {movie.year}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white/5 rounded-[3rem] border border-dashed border-white/10">
          <p className="text-gray-500 font-bold italic uppercase tracking-widest">No Movies Found Matching Your Search</p>
        </div>
      )}

      {/* নিচের দিকে যদি আরও মুভি থাকে তবে একটা বাটন */}
      {!isExpanded && !searchQuery && filteredMovies.length > displayLimit && (
        <div className="mt-16 flex justify-center">
          <button 
            onClick={() => setIsExpanded(true)}
            className="btn btn-outline btn-primary px-12 rounded-2xl font-black uppercase tracking-widest hover:scale-105 transition-all shadow-lg shadow-primary/20"
          >
            Load More Movies
          </button>
        </div>
      )}
    </section>
  );
};

export default Movies;