import { use, useMemo } from "react";

const Movies = ({ promiseMovie, searchQuery, filterGenre }) => {
    const allMovies = use(promiseMovie);

    // মেমোইজড ফিল্টারিং লজিক
    const filteredMovies = useMemo(() => {
        return allMovies.filter(movie => {
            const matchesSearch = movie.title.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesGenre = filterGenre === "All" || movie.genre === filterGenre;
            return matchesSearch && matchesGenre;
        });
    }, [allMovies, searchQuery, filterGenre]);

    return (
        <div className="max-w-[1200px] mx-auto px-4">
            <div className="flex justify-between items-end mb-8">
                <div>
                    <h2 className="text-4xl font-black tracking-tight text-white">FEATURED MOVIES</h2>
                    <p className="text-gray-400 mt-1">Handpicked blockbusters for you</p>
                </div>
                <span className="badge badge-primary font-bold">{filteredMovies.length} Movies Found</span>
            </div>

            {filteredMovies.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {filteredMovies.map((movie) => (
                        <div key={movie.id} className="group bg-slate-900 border border-white/5 rounded-3xl overflow-hidden hover:border-primary/50 transition-all duration-500 hover:-translate-y-2 shadow-2xl">
                            <figure className="relative h-64 overflow-hidden">
                                <img
                                    src={movie.poster}
                                    alt={movie.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-2 py-1 rounded-lg flex items-center gap-1 border border-white/10">
                                    <span className="text-orange-400 text-sm font-bold">★ {movie.rating}</span>
                                </div>
                                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-slate-900 to-transparent">
                                    <span className="badge badge-primary badge-sm font-bold uppercase">{movie.genre}</span>
                                </div>
                            </figure>

                            <div className="p-5">
                                <h3 className="text-xl font-bold text-white mb-1 line-clamp-1">{movie.title}</h3>
                                <div className="flex items-center gap-3 text-xs text-gray-400 mb-4">
                                    <span>{movie.year}</span>
                                    <span>•</span>
                                    <span>{movie.duration}</span>
                                </div>
                                <p className="text-sm text-gray-400 line-clamp-2 mb-5 h-10">{movie.description}</p>
                                
                                <div className="flex gap-2">
                                    <button className="btn btn-primary btn-sm flex-1 rounded-xl">Watch Now</button>
                                    <button className="btn btn-square btn-outline btn-sm rounded-xl hover:bg-white hover:text-black">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-20 bg-slate-900/50 rounded-3xl border border-dashed border-white/10">
                    <p className="text-xl text-gray-500">No movies found matching your search.</p>
                </div>
            )}
        </div>
    );
};

export default Movies;