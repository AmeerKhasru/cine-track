import { Link } from 'react-router-dom';

const WishlistPage = ({ wishlist, handleRemoveFromWishlist, setSelectedMovie }) => (
  <div className="max-w-7xl mx-auto px-6 py-20 min-h-[70vh]">
    <div className="flex justify-between items-center mb-10">
      <h2 className="text-4xl font-black italic uppercase">My <span className="text-primary">Watchlist</span></h2>
      <Link to="/" className="btn btn-outline btn-sm">← Back Home</Link>
    </div>

    {wishlist.length === 0 ? (
      <div className="text-center py-20 bg-slate-900/30 rounded-3xl border border-dashed border-white/10">
        <p className="text-xl text-slate-500">Your list is empty.</p>
      </div>
    ) : (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {wishlist.map(movie => (
          <div key={movie.id} className="bg-slate-900 rounded-2xl p-4 border border-white/5">
            <img src={movie.poster} className="w-full h-48 object-cover rounded-xl mb-4" />
            <h4 className="font-bold truncate text-sm">{movie.title}</h4>
            <div className="flex gap-2 mt-4">
              <button onClick={() => setSelectedMovie(movie)} className="btn btn-xs btn-ghost">View</button>
              <button onClick={() => handleRemoveFromWishlist(movie.id)} className="btn btn-xs btn-error text-white flex-1">Remove</button>
            </div>
          </div>
        ))}
      </div>
    )}
  </div>
);

export default WishlistPage;