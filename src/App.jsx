import React, { Suspense, useEffect, useState } from 'react';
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

  // ১. সার্চ এবং ফিল্টার স্টেট
  const [searchQuery, setSearchQuery] = useState("");
  const [filterGenre, setFilterGenre] = useState("All");

  // ২. উইশলিস্ট স্টেট (Navbar এবং Movies কার্ডের সাথে কানেক্টেড)
  const [wishlist, setWishlist] = useState([]);

  // ৩. উইশলিস্টে মুভি অ্যাড করার ফাংশন
  const handleAddToWishlist = (movie) => {
    // চেক করা হচ্ছে মুভিটি আগে থেকেই লিস্টে আছে কি না
    const isAlreadyInWishlist = wishlist.find((item) => item.id === movie.id);

    if (!isAlreadyInWishlist) {
      setWishlist([...wishlist, movie]);
      // আপনি চাইলে এখানে একটি Toast Library (যেমন: react-hot-toast) ব্যবহার করতে পারেন
      console.log(`${movie.title} added to wishlist!`);
    } else {
      alert("This movie is already in your wishlist!");
    }
  };

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await fetch('/movie.json'); // পাবলিক ফোল্ডারে ফাইলটি থাকতে হবে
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
      {/* ন্যাভবারে উইশলিস্ট ডাটা এবং আইটেমগুলো পাঠানো হলো */}
      <Navbar 
        wishlistCount={wishlist.length} 
        wishlistItems={wishlist} 
      />

      <Hero />
      
      {/* সার্চ এবং ফিল্টার সেকশন */}
      <SearchControl 
        setSearchQuery={setSearchQuery} 
        setFilterGenre={setFilterGenre} 
      />

      {/* মুভি সেকশন - যেখানে addToWishlist ফাংশনটি প্রপস হিসেবে যাচ্ছে */}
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
    </div>
  );
}

export default App;