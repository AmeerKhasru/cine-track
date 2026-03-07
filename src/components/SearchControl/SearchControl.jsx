import React from 'react';

const SearchControl = ({ setSearchQuery, setFilterGenre, allMovies = [] }) => {
  
  // মুভি লিস্ট থেকে ইউনিক জেনার (Genre) বের করা (সেফটি চেকসহ)
  const genres = ["All", ...new Set(allMovies?.map(movie => movie.genre))];

  return (
    <section className="max-w-7xl mx-auto px-6 py-10 -mt-10 relative z-40">
      <div className="bg-slate-900/60 backdrop-blur-3xl border border-white/10 p-6 rounded-[2.5rem] shadow-2xl flex flex-col md:flex-row items-center gap-6">
        
        {/* সার্চ ইনপুট */}
        <div className="relative flex-1 w-full group">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 absolute left-5 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input 
            type="text" 
            placeholder="Search by title, actor, or director..." 
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-950/50 border border-white/5 py-4 pl-14 pr-6 rounded-2xl text-white focus:outline-none focus:border-primary/50 focus:ring-4 focus:ring-primary/10 transition-all placeholder:text-gray-600 font-medium"
          />
        </div>

        {/* জেনার ফিল্টার ড্রপডাউন */}
        <div className="flex items-center gap-4 w-full md:w-auto">
          <span className="text-xs font-black uppercase tracking-widest text-gray-500 whitespace-nowrap hidden lg:block">Filter By:</span>
          <select 
            onChange={(e) => setFilterGenre(e.target.value)}
            className="select select-bordered w-full md:w-48 bg-slate-950 border-white/10 rounded-2xl text-xs font-bold uppercase tracking-widest focus:border-primary focus:ring-0"
          >
            {/* এখানেও সেফটি চেক (?.) ব্যবহার করা হয়েছে */}
            {genres?.map((genre, index) => (
              <option key={index} value={genre}>{genre}</option>
            ))}
          </select>
        </div>
      </div>
    </section>
  );
};

export default SearchControl;