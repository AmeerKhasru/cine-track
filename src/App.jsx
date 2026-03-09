import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// সব কম্পোনেন্ট ইম্পোর্ট
import Navbar from './components/Navbar/Navbar';
import FloatingWishlist from './components/FloatingWishlist/FloatingWishlist';
import Hero from './components/Hero/Hero';
import SearchControl from './components/SearchControl/SearchControl';
import Movies from './components/Movies/Movies';
import MovieDetail from './components/MovieDetail/MovieDetail';
import TrendingSection from './components/TrendingSection/TrendingSection';
import LatestMovies from './components/LatestMovies/LatestMovies';
import WishlistPage from './components/WishList/WishList';
import Footer from './components/Footer/Footer';
import SignUpModal from './components/SignUpModal/SignUpModal';

function App() {
  const [allMovies, setAllMovies] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterGenre, setFilterGenre] = useState("All");
  const [wishlist, setWishlist] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [user, setUser] = useState(null);

  // Modal States
  const [isSignUpOpen, setIsSignUpOpen] = useState(false);

  // ১. মুভি ডাটা ফেচ
  useEffect(() => {
    fetch('/movie.json')
      .then(res => res.json())
      .then(data => setAllMovies(data))
      .catch(() => toast.error("Movies load hotay somossa hoyeche!"));
  }, []);

  // ২. Scroll position check (Back to Top)
  useEffect(() => {
    const handleScroll = () => {
      setShowTopBtn(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // ৩. উইশলিস্ট হ্যান্ডলার
  const handleAddToWishlist = (movie) => {
    if (!wishlist.find(m => m.id === movie.id)) {
      setWishlist([...wishlist, movie]);
      toast.success(`${movie.title} added in Wishlist!`);
    } else {
      toast.info("Already added in Wishlist!");
    }
  };

  const handleRemoveFromWishlist = (id) => {
    setWishlist(wishlist.filter(m => m.id !== id));
    toast.warn("Removed From Wishlist.");
  };

  // ৪. অথেনটিকেশন হ্যান্ডলার
  const handleSignUp = (userData) => {
    setUser({
      name: userData.name,
      avatar: `https://ui-avatars.com/api/?name=${userData.name}&background=random`
    });
    toast.success(`Welcome to CineTrack, ${userData.name}!`);
    setIsSignUpOpen(false);
  };

  const handleLogin = () => {
    setUser({ name: "Alex Jhon", avatar: "https://i.pravatar.cc/150?u=alex" });
    toast.success("Welcome back, Alex!");
  };

  const handleLogout = () => {
    setUser(null);
    toast.info("Logged out successfully");
  };

  // ৫. ডাটা ফিল্টারিং
  const trendingMovies = allMovies.filter(m => m.rating >= 8.5);
  const latestMovies = [...allMovies].sort((a, b) => b.year - a.year).slice(0, 6);

  return (
    <Router>
      <div className="bg-slate-950 min-h-screen text-slate-200 relative selection:bg-primary selection:text-white font-sans">

        {/* Navigation & Floating UI */}
        <Navbar
          wishlistCount={wishlist.length}
          wishlistItems={wishlist}
          user={user}
          onSignInClick={handleLogin} // Sign In বাটন ক্লিক করলে লগইন হবে
          onSignUpClick={() => setIsSignUpOpen(true)} // Sign Up বাটন ক্লিক করলে মোডাল খুলবে
          onLogout={handleLogout}
        />
        
        <FloatingWishlist count={wishlist.length} />

        <Routes>
          <Route path="/" element={
            <div className="pb-20">
              <Hero />
              
              <SearchControl
                setSearchQuery={setSearchQuery}
                setFilterGenre={setFilterGenre}
                allMovies={allMovies} // এটি না পাঠালে সার্চ কন্ট্রোল এরর দিবে
              />

              {!searchQuery && filterGenre === "All" && (
                <>
                  <TrendingSection movies={trendingMovies} setSelectedMovie={setSelectedMovie} />
                  <LatestMovies movies={latestMovies} setSelectedMovie={setSelectedMovie} />
                </>
              )}

              <Movies
                movies={allMovies}
                searchQuery={searchQuery}
                filterGenre={filterGenre}
                handleAddToWishlist={handleAddToWishlist}
                setSelectedMovie={setSelectedMovie}
                wishlist={wishlist}
              />
            </div>
          } />

          <Route path="/wishlist" element={
            <WishlistPage
              wishlist={wishlist}
              handleRemoveFromWishlist={handleRemoveFromWishlist}
              setSelectedMovie={setSelectedMovie}
            />
          } />
        </Routes>

        {/* Back to Top Button */}
        {showTopBtn && (
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-10 right-10 z-[60] btn btn-circle btn-primary shadow-[0_0_30px_rgba(79,70,229,0.5)] border-none animate-bounce"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 15l7-7 7 7" />
            </svg>
          </button>
        )}

        {/* Sign Up Modal */}
        <SignUpModal 
          isOpen={isSignUpOpen} 
          onClose={() => setIsSignUpOpen(false)} 
          onSignUp={handleSignUp} 
        />

        {/* Movie Detail Modal */}
        {selectedMovie && (
          <MovieDetail
            movie={selectedMovie}
            onClose={() => setSelectedMovie(null)}
            handleAddToWishlist={handleAddToWishlist}
            wishlist={wishlist}
          />
        )}

        <Footer />
        <ToastContainer position="bottom-right" theme="dark" autoClose={2000} />
      </div>
    </Router>
  );
}

export default App; 