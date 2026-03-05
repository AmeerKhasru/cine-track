import React from 'react';

const SearchControl = ({ setSearchQuery, setFilterGenre, sortByRating }) => {
    return (
        <div id="moviesection" className="max-w-[1200px] mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-slate-900/40 backdrop-blur-md p-6 rounded-2xl border border-white/10 shadow-xl">
                
                {/* ১. সার্চ বার */}
                <div className="relative w-full md:w-1/2">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </span>
                    <input 
                        type="text" 
                        placeholder="Search movies by title..." 
                        className="input input-bordered w-full pl-10 bg-slate-800/50 text-white border-white/10 focus:border-primary focus:outline-none"
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>

                {/* ২. ফিল্টার এবং সর্টিং কন্ট্রোল */}
                <div className="flex gap-3 w-full md:w-auto">
                    <select 
                        className="select select-bordered bg-slate-800/50 text-white border-white/10 focus:border-primary"
                        onChange={(e) => setFilterGenre(e.target.value)}
                    >
                        <option value="All">All Genres</option>
                        <option value="Sci-Fi">Sci-Fi</option>
                        <option value="Action">Action</option>
                        <option value="Crime">Crime</option>
                        <option value="Animation">Animation</option>
                    </select>

                    <button 
                        onClick={sortByRating}
                        className="btn btn-primary shadow-lg shadow-primary/20 border-none"
                    >
                        Top Rated
                    </button>
                </div>

            </div>
        </div>
    );
};

export default SearchControl;