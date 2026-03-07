import { Link } from 'react-router-dom';

const Navbar = ({ wishlistCount, wishlistItems }) => (
  <nav className="navbar bg-slate-900/80 sticky top-0 z-50 backdrop-blur-md px-6 border-b border-white/5">
    <div className="flex-1">
      <Link to="/" className="text-2xl font-black italic tracking-tighter">CINE<span className="text-primary">TRACK</span></Link>
    </div>
    <div className="flex-none gap-4">
      <div className="dropdown dropdown-end">
        <label tabIndex={0} className="btn btn-ghost btn-circle">
          <div className="indicator">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
            <span className="badge badge-sm badge-primary indicator-item">{wishlistCount}</span>
          </div>
        </label>
        <div tabIndex={0} className="mt-3 z-[1] card card-compact dropdown-content w-64 bg-slate-800 shadow-xl border border-white/10">
          <div className="card-body">
            <span className="font-bold text-lg">{wishlistCount} Saved Movies</span>
            <div className="max-h-48 overflow-y-auto">
              {wishlistItems.map(item => (
                <div key={item.id} className="flex gap-2 mb-2 items-center">
                  <img src={item.poster} className="w-8 h-10 object-cover rounded" />
                  <span className="text-xs truncate">{item.title}</span>
                </div>
              ))}
            </div>
            <Link to="/wishlist" className="btn btn-primary btn-sm btn-block">Go to Wishlist</Link>
          </div>
        </div>
      </div>
    </div>
  </nav>
);

export default Navbar;