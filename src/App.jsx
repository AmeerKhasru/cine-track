import React, { Suspense, useEffect, useState } from 'react';
// ১. Toastify ইম্পোর্ট করুন
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import SearchControl from './components/SearchControl/SearchControl';
import Movies from './components/Movies/Movies';
import CTA from './components/CTA/CTA';
import Footer from './components/Footer/Footer';
import './App.css';

function App() {
  const [promiseMovie, setPromiseMovie] = useState(null);
  const [error, setError] = useState(null);

  // সার্চ এবং ফিল্টার স্টেট
  const [searchQuery, setSearchQuery] = useState("");
  const [filterGenre, setFilterGenre] = useState("All");

  // উইশলিস্ট স্টেট
  const [wishlist, setWishlist] = useState([]);

  // ২. উইশলিস্টে মুভি অ্যাড করার ফাংশন (Toast সহ)
  const handleAddToWishlist = (movie) => {
    const isAlreadyInWishlist = wishlist.find((item) => item.id === movie.id);

    if (!isAlreadyInWishlist) {
      setWishlist([...wishlist, movie]);
      
      // সাকসেস টোস্ট
      toast.success(`${movie.title} added to wishlist!`, {
        position: "bottom-right",
        autoClose: 3000,
        theme: "dark",
      });
    } else {
      // ওয়ার্নিং টোস্ট
      toast.info("This movie is already in your wishlist!", {
        position: "bottom-right",
        autoClose: 2000,
        theme: "dark",
      });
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

  if (error) {
    return (
      <div className="bg-slate-950 min-h-screen text-white flex flex-col items-center justify-center p-10">
        <div className="alert alert-error shadow-lg max-w-md">
          <span>{error}</span>
        </div>
        <button onClick={() => window.location.reload()} className="btn btn-outline mt-5">Reload Page</button>
      </div>
    );
  }

  return (
    <div className="bg-slate-950 min-h-screen selection:bg-primary selection:text-white">
      {/* ন্যাভবার */}
      <Navbar 
        wishlistCount={wishlist.length} 
        wishlistItems={wishlist} 
      />

      <Hero />
      
      <SearchControl 
        setSearchQuery={setSearchQuery} 
        setFilterGenre={setFilterGenre} 
      />

      <Suspense fallback={
        <div className="py-20 flex flex-col items-center gap-4">
          <span className="loading loading-spinner loading-lg text-primary"></span>
          <p className="text-gray-500 italic">Preparing Cinema Experience...</p>
        </div>
      }>
        {promiseMovie && (
          <Movies 
            promiseMovie={promiseMovie} 
            searchQuery={searchQuery} 
            filterGenre={filterGenre}
            handleAddToWishlist={handleAddToWishlist} 
          />
        )}
      </Suspense>

      <CTA />
      <Footer />

      {/* ৩. টোস্ট কন্টেইনার (এটি কম্পোনেন্টগুলোর নিচে রাখতে হয়) */}
      <ToastContainer 
        limit={3}
        pauseOnFocusLoss={false}
      />
    </div>
  );
}

export default App;