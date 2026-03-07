import React, { useEffect, useRef } from 'react';

const TrendingSection = ({ movies, setSelectedMovie }) => {
  if (!movies || movies.length === 0) return null;

  // অসীম লুপের জন্য মুভিগুলোকে ট্রিপল করা
  const loopedMovies = [...movies, ...movies, ...movies];
  const scrollRef = useRef(null);

  // শুরুতে স্ক্রলবারকে মাঝখানের সেটে নিয়ে যাওয়া
  useEffect(() => {
    if (scrollRef.current) {
      const cardWidth = 300 + 24; // কার্ডের উইডথ + গ্যাপ
      scrollRef.current.scrollLeft = movies.length * cardWidth;
    }
  }, [movies]);

  const handleInfiniteScroll = () => {
    const container = scrollRef.current;
    if (!container) return;

    const cardWidth = 300 + 24;
    const totalContentWidth = movies.length * cardWidth;

    if (container.scrollLeft >= totalContentWidth * 2) {
      container.style.scrollBehavior = 'auto';
      container.scrollLeft = totalContentWidth;
    } else if (container.scrollLeft <= 0) {
      container.style.scrollBehavior = 'auto';
      container.scrollLeft = totalContentWidth;
    }
  };

  const scroll = (direction) => {
    const container = scrollRef.current;
    const cardWidth = 324; // ৩০০০ পিক্সেল + গ্যাপ

    if (container) {
      container.style.scrollBehavior = 'smooth';
      container.scrollBy({
        left: direction === 'left' ? -cardWidth : cardWidth,
      });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 relative group">
      {/* হেডার */}
      <div className="flex items-center gap-4 mb-10">
        <h2 className="text-3xl font-black italic uppercase text-white tracking-tighter">
          Trending <span className="text-primary">Now</span>
        </h2>
        <div className="h-[1px] flex-1 bg-gradient-to-r from-primary/30 to-transparent"></div>
      </div>

      {/* মেইন এরিয়া যেখানে বাটনগুলো থাকবে */}
      <div className="relative">
        
        {/* বাম পাশের সেই বাটন (Floating Left Arrow) */}
        <button 
          onClick={() => scroll('left')}
          className="absolute left-[-25px] top-1/2 -translate-y-1/2 z-30 btn btn-circle btn-primary shadow-2xl shadow-primary/40 opacity-0 group-hover:opacity-100 transition-all duration-300 hidden lg:flex border-none text-white text-xl"
        >
          ❮
        </button>

        {/* মুভি লিস্ট কন্টেইনার */}
        <div 
          ref={scrollRef}
          onScroll={handleInfiniteScroll}
          className="flex gap-6 overflow-x-auto pb-10 scrollbar-hide select-none"
        >
          {loopedMovies.map((movie, index) => (
            <div 
              key={`${movie.id}-${index}`}
              onClick={() => setSelectedMovie(movie)}
              className="min-w-[300px] h-[180px] relative group/card cursor-pointer rounded-[2.5rem] overflow-hidden border border-white/5 bg-slate-900 transition-all duration-500 hover:border-primary/50 shadow-2xl"
            >
              <img 
                src={movie.poster} 
                className="w-full h-full object-cover opacity-60 group-hover/card:opacity-100 group-hover/card:scale-110 transition-all duration-700" 
                alt="" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent flex flex-col justify-end p-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="bg-yellow-500 text-black text-[10px] font-black px-2 py-0.5 rounded shadow-lg">★ {movie.rating}</span>
                </div>
                <h4 className="text-white font-bold text-xl leading-tight truncate drop-shadow-md">
                  {movie.title}
                </h4>
                <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mt-1 opacity-0 group-hover/card:opacity-100 transition-opacity">
                  {movie.genre}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* ডান পাশের সেই বাটন (Floating Right Arrow) */}
        <button 
          onClick={() => scroll('right')}
          className="absolute right-[-25px] top-1/2 -translate-y-1/2 z-30 btn btn-circle btn-primary shadow-2xl shadow-primary/40 opacity-0 group-hover:opacity-100 transition-all duration-300 hidden lg:flex border-none text-white text-xl"
        >
          ❯
        </button>

      </div>
    </div>
  );
};

export default TrendingSection;