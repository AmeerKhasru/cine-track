import React, { Suspense, useEffect, useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import SearchControl from './components/SearchControl/SearchControl';
import Movies from './components/Movies/Movies';
import MovieDetail from './components/MovieDetail/MovieDetail'; // নতুন ইম্পোর্ট
import CTA from './components/CTA/CTA';
import Footer from './components/Footer/Footer';
import './App.css';

function App() {
  const [promiseMovie, setPromiseMovie] = useState(null);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterGenre, setFilterGenre] = useState("All");
  const [wishlist, setWishlist] = useState([]);

  // ১. ডিটেইলস দেখানোর জন্য স্টেট
  const [selectedMovie, setSelectedMovie] = useState(null);

  const handleAddToWishlist = (movie) => {
    const isExist = wishlist.find((item) => item.id === movie.id);
    if (!isExist) {
      setWishlist([...wishlist, movie]);
      toast.success(`${movie.title} added to wishlist!`, { theme: "dark" });
    } else {
      toast.info("Already in your wishlist!", { theme: "dark" });
    }
  };

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await fetch('/movie.json');
        if (!response.ok) throw new Error('Failed to fetch movies.');
        const data = await response.json();
        setPromiseMovie(Promise.resolve(data));
      } catch (err) {
        setError(err.message);
      }
    };
    fetchMovies();
  }, []);

  return (
    <div className="bg-slate-950 min-h-screen">
      <Navbar wishlistCount={wishlist.length} wishlistItems={wishlist} />
      <Hero />
      <SearchControl setSearchQuery={setSearchQuery} setFilterGenre={setFilterGenre} />

      <Suspense fallback={<div className="text-center py-20">Loading...</div>}>
        {promiseMovie && (
          <Movies 
            promiseMovie={promiseMovie} 
            searchQuery={searchQuery} 
            filterGenre={filterGenre}
            handleAddToWishlist={handleAddToWishlist}
            setSelectedMovie={setSelectedMovie} // এখানে setSelectedMovie পাঠানো হলো
          />
        )}
      </Suspense>

      {/* ২. আলাদা কম্পোনেন্টে মুভি ডিটেইলস */}
      {selectedMovie && (
        <MovieDetail 
          movie={selectedMovie} 
          onClose={() => setSelectedMovie(null)} 
          handleAddToWishlist={handleAddToWishlist}
        />
      )}

      <CTA />
      <Footer />
      <ToastContainer />
    </div>
  );
}

export default App;