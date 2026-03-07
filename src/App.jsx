import React, { Suspense, useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Components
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

  // ২. উইশলিস্ট লজিক
  const handleAddToWishlist = (movie) => {
    if (!wishlist.find((item) => item.id === movie.id)) {
      setWishlist([...wishlist, movie]);
      toast.success(`${movie.title} added to wishlist!`);
    } else {
      toast.info("Already in your wishlist!");
    }
  };

  const handleRemoveFromWishlist = (id) => {
    setWishlist(wishlist.filter(movie => movie.id !== id));
    toast.error("Movie removed");
  };

  // ৩. ট্রেন্ডিং এবং লেটেস্ট ফিল্টারিং
  const trendingMovies = [...allMovies].filter(m => m.rating >= 8.5).slice(0, 5);
  const latestMovies = [...allMovies].sort((a, b) => b.year - a.year).slice(0, 5);

  return (
    <Router>
      <div className="bg-slate-950 min-h-screen text-slate-200 selection:bg-primary selection:text-white">
        <Navbar wishlistCount={wishlist.length} wishlistItems={wishlist} />
        
        <Routes>
          <Route path="/" element={
            <>
              <Hero />
              <SearchControl 
                setSearchQuery={setSearchQuery} 
                setFilterGenre={setFilterGenre} 
                allMovies={allMovies}
              />
              
              {/* সার্চ বা ফিল্টার না করলে ট্রেন্ডিং ও লেটেস্ট দেখাবে */}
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

              <Suspense fallback={<div className="text-center py-20">Loading...</div>}>
                <Movies 
                  movies={allMovies} 
                  searchQuery={searchQuery} 
                  filterGenre={filterGenre}
                  handleAddToWishlist={handleAddToWishlist}
                  setSelectedMovie={setSelectedMovie}
                />
              </Suspense>
              <CTA />
            </>
          } />

          <Route path="/wishlist" element={
            <WishlistPage 
              wishlist={wishlist} 
              handleRemoveFromWishlist={handleRemoveFromWishlist}
              setSelectedMovie={setSelectedMovie} 
            />
          } />
        </Routes>

        {selectedMovie && (
          <MovieDetail 
            movie={selectedMovie} 
            onClose={() => setSelectedMovie(null)} 
            handleAddToWishlist={handleAddToWishlist}
          />
        )}

        <Footer />
        <ToastContainer position="bottom-right" theme="dark" />
      </div>
    </Router>
  );
}

export default App;