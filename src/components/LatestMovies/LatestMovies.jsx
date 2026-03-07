import React from 'react';

const LatestMovies = ({ movies, setSelectedMovie }) => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="flex items-center gap-4 mb-8">
        <h2 className="text-3xl font-black italic uppercase text-white">Latest <span className="text-primary">Releases</span></h2>
        <div className="h-[1px] flex-1 bg-gradient-to-r from-primary/50 to-transparent"></div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
        {movies.map((movie) => (
          <div 
            key={movie.id} 
            onClick={() => setSelectedMovie(movie)}
            className="group cursor-pointer"
          >
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-white/5 mb-3">
              <img src={movie.poster} className="w-full h-full object-cover group-hover:opacity-50 transition-all" alt="" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="btn btn-primary btn-circle btn-sm shadow-xl">▶</button>
              </div>
              <div className="absolute bottom-2 left-2 right-2 bg-white/10 backdrop-blur-md py-1 px-2 rounded-lg text-center">
                 <span className="text-[10px] font-bold text-white uppercase">{movie.year} • NEW</span>
              </div>
            </div>
            <h4 className="text-white font-bold text-sm truncate">{movie.title}</h4>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LatestMovies;