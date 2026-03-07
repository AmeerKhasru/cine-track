const SearchControl = ({ setSearchQuery, setFilterGenre, allMovies }) => {
  const genres = ["All", ...new Set(allMovies.map(m => m.genre))];

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row gap-4 items-center bg-slate-900/50 rounded-3xl border border-white/5 mt-[-50px] relative z-20 backdrop-blur-xl">
      <input 
        type="text" 
        placeholder="Search for movies..." 
        className="input input-bordered w-full md:flex-1 bg-slate-800 border-white/10 focus:border-primary"
        onChange={(e) => setSearchQuery(e.target.value)}
      />
      <select 
        className="select select-bordered bg-slate-800 border-white/10 w-full md:w-48"
        onChange={(e) => setFilterGenre(e.target.value)}
      >
        {genres.map(g => <option key={g} value={g}>{g}</option>)}
      </select>
    </div>
  );
};

export default SearchControl;