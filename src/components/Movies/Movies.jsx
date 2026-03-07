import { useMemo } from 'react';

const Movies = ({ movies, searchQuery, filterGenre, handleAddToWishlist, setSelectedMovie }) => {
  const filtered = useMemo(() => {
    return movies.filter(m => 
      m.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
      (filterGenre === "All" || m.genre === filterGenre)
    );
  }, [movies, searchQuery, filterGenre]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {filtered.map(movie => (
          <div key={movie.id} className="group bg-slate-900 border border-white/5 rounded-3xl overflow-hidden hover:border-primary/50 transition-all shadow-2xl relative">
            <img src={movie.poster} className="h-72 w-full object-cover group-hover:scale-105 transition-transform" />
            <button 
              onClick={() => handleAddToWishlist(movie)}
              className="absolute top-4 right-4 btn btn-circle btn-sm bg-black/50 border-none text-white hover:bg-primary"
            >
              ❤
            </button>
            <div className="p-5">
              <h3 className="font-bold text-lg truncate">{movie.title}</h3>
              <p className="text-xs text-slate-500 mb-4">{movie.genre} • {movie.year}</p>
              <button 
                onClick={() => setSelectedMovie(movie)}
                className="btn btn-primary btn-sm btn-block rounded-xl"
              >Details</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Movies;