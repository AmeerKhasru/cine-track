import React, { Suspense, useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Components ইম্পোর্ট (নিশ্চিত করুন আপনার পাথগুলো সঠিক আছে)
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import SearchControl from './components/SearchControl/SearchControl';
import Movies from './components/Movies/Movies';
import MovieDetail from './components/MovieDetail/MovieDetail';
import TrendingSection from './components/TrendingSection/TrendingSection';
import LatestMovies from './components/LatestMovies/LatestMovies';
import WishlistPage from './components/WishList/WishList';
import CTA from './components/CTA/CTA';
import Footer from './components/Footer/Footer';
import './App.css';

function App() {
  const [allMovies, setAllMovies] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterGenre, setFilterGenre] = useState("All");
  const [wishlist, setWishlist] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showTopBtn, setShowTopBtn] = useState(false);

  // ১. মুভি ডাটা ফেচ করা
  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await fetch('/movie.json');
        if (!response.ok) throw new Error('Failed to fetch movies.');
        const data = await response.json();
        setAllMovies(data);
        setLoading(false);
      } catch (err) {
        toast.error("Error loading movies!");
        setLoading(false);
      }
    };
    fetchMovies();
  }, []);

  // ২. স্ক্রল পজিশন চেক করা (Back to Top বাটনের জন্য)
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 500) {
        setShowTopBtn(true);
      } else {
        setShowTopBtn(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // ৩. উইশলিস্ট হ্যান্ডলিং
  const handleAddToWishlist = (movie) => {
    const isExist = wishlist.find((item) => item.id === movie.id);
    if (!isExist) {
      setWishlist([...wishlist, movie]);
      toast.success(`${movie.title} added to wishlist!`, {
        position: "bottom-right",
        theme: "dark",
      });
    } else {
      toast.info("Already in your wishlist!", {
        position: "bottom-right",
        theme: "dark",
      });
    }
  };

  const handleRemoveFromWishlist = (id) => {
    setWishlist(wishlist.filter(movie => movie.id !== id));
    toast.error("Movie removed from wishlist", {
      position: "bottom-right",
      theme: "dark",
    });
  };

  // ৪. টপ বাটনে ক্লিক করলে উপরে যাওয়া
  const goToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ৫. ট্রেন্ডিং এবং লেটেস্ট ফিল্টারিং
  const trendingMovies = allMovies.filter(m => m.rating >= 8.5);
  const latestMovies = [...allMovies].sort((a, b) => b.year - a.year).slice(0, 5);

  return (
    <Router>
      <div className="bg-slate-950 min-h-screen text-slate-200 selection:bg-primary selection:text-white relative">
        
        {/* ন্যাভবার */}
        <Navbar wishlistCount={wishlist.length} wishlistItems={wishlist} />
        
        <Routes>
          {/* হোম পেজ */}
          <Route path="/" element={
            <>
              <Hero />
              <SearchControl 
                setSearchQuery={setSearchQuery} 
                setFilterGenre={setFilterGenre} 
                allMovies={allMovies}
              />
              
              {/* যখন ইউজার সার্চ করবে না তখন ট্রেন্ডিং ও লেটেস্ট দেখাবে */}
              {!searchQuery && filterGenre === "All" && (
                <>
                  <TrendingSection 
                    movies={trendingMovies} 
                    setSelectedMovie={setSelectedMovie} 
                  />
                  <LatestMovies 
                    movies={latestMovies} 
                    setSelectedMovie={setSelectedMovie} 
                  />
                </>
              )}

              {/* মেইন মুভি গ্রিড */}
              <Suspense fallback={<div className="flex justify-center py-20"><span className="loading loading-bars text-primary"></span></div>}>
                {loading ? (
                  <div className="text-center py-20 text-slate-500 italic uppercase tracking-widest animate-pulse font-bold">
                    Discovering Cinema...
                  </div>
                ) : (
                  <Movies 
                    movies={allMovies} 
                    searchQuery={searchQuery} 
                    filterGenre={filterGenre}
                    handleAddToWishlist={handleAddToWishlist}
                    setSelectedMovie={setSelectedMovie}
                  />
                )}
              </Suspense>
              
              <CTA />
            </>
          } />

          {/* উইশলিস্ট পেজ */}
          <Route path="/wishlist" element={
            <WishlistPage 
              wishlist={wishlist} 
              handleRemoveFromWishlist={handleRemoveFromWishlist}
              setSelectedMovie={setSelectedMovie} 
            />
          } />
        </Routes>

        {/* ৬. ফ্লোটিং ব্যাক টু টপ বাটন */}
        {showTopBtn && (
          <button
            onClick={goToTop}
            className="fixed bottom-10 right-10 z-[60] btn btn-circle btn-primary shadow-[0_0_30px_rgba(79,70,229,0.6)] border-none animate-bounce hover:animate-none hover:scale-110 transition-all duration-300 group"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 group-hover:-translate-y-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 15l7-7 7 7" />
            </svg>
          </button>
        )}

        {/* ৭. মুভি ডিটেইলস মোডাল */}
        {selectedMovie && (
          <MovieDetail 
            movie={selectedMovie} 
            onClose={() => setSelectedMovie(null)} 
            handleAddToWishlist={handleAddToWishlist}
            wishlist={wishlist}
          />
        )}

        <Footer />
        
        {/* টোস্ট নোটিফিকেশন কন্টেইনার */}
        <ToastContainer 
          position="bottom-right"
          autoClose={2500}
          hideProgressBar={false}
          newestOnTop={true}
          closeOnClick
          theme="dark"
        />
      </div>
    </Router>
  );
}

export default App;