const MovieDetail = ({ movie, onClose, handleAddToWishlist }) => (
  <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
    <div className="bg-slate-900 max-w-4xl w-full rounded-[2rem] overflow-hidden border border-white/10 flex flex-col md:flex-row relative">
      <button onClick={onClose} className="btn btn-circle btn-sm absolute right-4 top-4 z-10">✕</button>
      <img src={movie.poster} className="w-full md:w-1/3 object-cover h-96 md:h-auto" />
      <div className="p-8 md:p-12">
        <span className="badge badge-primary mb-4">{movie.genre}</span>
        <h2 className="text-4xl font-black mb-2 uppercase italic">{movie.title}</h2>
        <p className="text-slate-500 font-bold mb-6">{movie.year} • {movie.duration} • ★ {movie.rating}</p>
        <p className="text-slate-400 text-lg mb-8 leading-relaxed italic">"{movie.description}"</p>
        <div className="flex gap-4">
          <button className="btn btn-primary px-8 rounded-xl font-bold">Play Now</button>
          <button onClick={() => handleAddToWishlist(movie)} className="btn btn-outline px-8 rounded-xl">Save</button>
        </div>
      </div>
    </div>
  </div>
);

export default MovieDetail;