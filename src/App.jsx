import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Movies from './components/Movies/Movies';
import { Suspense, useEffect, useState } from 'react';
import './App.css';
import SearchControl from './components/SearchControl/SearchControl';

function App() {
  const [promiseMovie, setPromiseMovie] = useState(null);
  const [error, setError] = useState(null);
  
  // ফিল্টারিং স্টেট
  const [searchQuery, setSearchQuery] = useState("");
  const [filterGenre, setFilterGenre] = useState("All");

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await fetch('/movie.json'); // নিশ্চিত করুন ফাইলটির নাম movie.json
        if (!response.ok) throw new Error('Failed to fetch movies');
        const data = await response.json();
        setPromiseMovie(Promise.resolve(data));
      } catch (err) {
        setError(err.message);
      }
    };
    fetchMovies();
  }, []);

  return (
    <div className="bg-slate-950 min-h-screen pb-20 text-white">
      <Navbar />
      <Hero />
      
      {/* লজিক পাস করা হলো */}
      <SearchControl 
        setSearchQuery={setSearchQuery} 
        setFilterGenre={setFilterGenre} 
      />

      <Suspense fallback={
        <div className="flex justify-center my-20">
          <span className="loading loading-spinner loading-lg text-primary"></span>
        </div>
      }>
        {promiseMovie && (
          <Movies 
            promiseMovie={promiseMovie} 
            searchQuery={searchQuery} 
            filterGenre={filterGenre}
          />
        )}
      </Suspense>
    </div>
  );
}

export default App;