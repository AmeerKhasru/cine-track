import { use, useMemo } from "react";

const Movies = ({ promiseMovie, searchQuery, filterGenre, handleAddToWishlist, setSelectedMovie }) => {
    const allMovies = use(promiseMovie);

    const filteredMovies = useMemo(() => {
        return allMovies.filter(movie => {
            const matchesSearch = movie.title.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesGenre = filterGenre === "All" || movie.genre === filterGenre;
            return matchesSearch && matchesGenre;
        });
    }, [allMovies, searchQuery, filterGenre]);

    return (
        <div className="max-w-[1200px] mx-auto px-4 py-10">
            {/* Header Section */}
            <div className="flex justify-between items-end mb-10">
                <div>
                    <h2 className="text-4xl font-black tracking-tighter text-white uppercase italic">
                        Explore <span className="text-primary underline decoration-indigo-500/30">Movies</span>
                    </h2>
                </div>
                <div className="badge badge-outline border-white/10 text-gray-400 p-4 rounded-xl">
                    {filteredMovies.length} Results
                </div>
            </div>

            {/* Movie Grid */}
            {filteredMovies.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {filteredMovies.map((movie) => (
                        <div key={movie.id} className="group bg-slate-900 border border-white/5 rounded-[2.5rem] overflow-hidden hover:border-primary/40 transition-all duration-500 hover:-translate-y-2 shadow-2xl relative">

                            {/* ১. পোস্টার সেকশন */}
                            <figure className="relative h-80 overflow-hidden">
                                <img
                                    src={movie.poster}
                                    alt={movie.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />

                                {/* উইশলিস্ট বাটন - কার্ডের ইমেজের ওপর ফ্লোটিং অবস্থায় */}
                                <button
                                    onClick={() => handleAddToWishlist(movie)}
                                    className="absolute top-4 right-4 z-10 btn btn-circle btn-sm bg-black/40 backdrop-blur-md border-white/10 hover:bg-primary hover:border-primary text-white transition-all duration-300 shadow-xl"
                                    title="Add to Wishlist"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                    </svg>
                                </button>

                                {/* রেটিং ব্যাজ */}
                                <div className="absolute top-4 left-4 bg-yellow-500 text-black text-[10px] font-black px-2 py-1 rounded-lg flex items-center gap-1 shadow-lg">
                                    ★ {movie.rating}
                                </div>
                            </figure>

                            {/* ২. মুভি ডিটেইলস */}
                            <div className="p-6">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="text-xl font-extrabold text-white truncate w-40">{movie.title}</h3>
                                    <span className="text-[10px] bg-white/5 text-gray-400 px-2 py-1 rounded-md uppercase tracking-widest font-bold">
                                        {movie.genre}
                                    </span>
                                </div>

                                <div className="flex items-center gap-3 text-[11px] font-bold text-gray-500 mb-4 uppercase tracking-tighter">
                                    <span>{movie.year}</span>
                                    <span className="w-1 h-1 bg-gray-700 rounded-full"></span>
                                    <span>{movie.duration}</span>
                                </div>

                                <p className="text-sm text-gray-400 line-clamp-2 mb-6 leading-relaxed opacity-80 italic">
                                    "{movie.description}"
                                </p>

                                {/* ৩. মেইন অ্যাকশন বাটন */}
                                <div className="flex gap-2 mt-auto">
                                    <button
                                        onClick={() => setSelectedMovie(movie)} // বাটন ক্লিকের সাথে সাথে selectedMovie স্টেট আপডেট হবে
                                        className="btn btn-primary btn-sm flex-1 rounded-xl"
                                    >
                                        Watch Details
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center py-32 bg-slate-900/40 rounded-[3rem] border-2 border-dashed border-white/5">
                    <p className="text-2xl font-black text-gray-700 uppercase tracking-widest">No Movies Found</p>
                </div>
            )}
        </div>
    );
};

export default Movies;