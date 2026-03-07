import React, { useState } from 'react';
import { toast } from 'react-toastify';

const CTA = () => {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    
    if (!email) {
      toast.error("Please enter a valid email!");
      return;
    }

    setIsSubmitting(true);

    // একটি ফেক API কল সিমুলেট করা হচ্ছে
    setTimeout(() => {
      toast.success("Welcome to the CINETRACK family! Check your inbox.");
      setEmail(""); // ইনপুট ফিল্ড খালি করা
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="relative overflow-hidden bg-indigo-600 rounded-[3rem] p-8 md:p-16 shadow-2xl shadow-indigo-500/20">
        
        {/* Background Decor */}
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-64 h-64 bg-black/20 rounded-full blur-3xl"></div>

        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="text-center md:text-left md:max-w-xl">
            <h2 className="text-4xl md:text-5xl font-black text-white leading-tight mb-4 italic uppercase tracking-tighter">
              Ready to track your <span className="text-black/40">next watch?</span>
            </h2>
            <p className="text-indigo-100 text-lg opacity-80">
              Join 5,000+ movie lovers. Get notified about latest blockbusters and personalized recommendations.
            </p>
          </div>

          <div className="w-full md:w-auto">
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 bg-white/10 p-2 rounded-[2rem] backdrop-blur-md border border-white/20">
              <input 
                type="email" 
                placeholder="Enter your email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input input-ghost w-full sm:w-64 focus:bg-transparent text-white placeholder:text-indigo-200 border-none focus:outline-none"
              />
              <button 
                type="submit"
                disabled={isSubmitting}
                className={`btn btn-white rounded-[1.5rem] px-8 font-bold uppercase tracking-wider transition-all shadow-xl ${isSubmitting ? 'loading' : ''}`}
              >
                {isSubmitting ? 'Joining...' : 'Get Started'}
              </button>
            </form>
            <p className="text-[10px] text-center mt-3 text-indigo-200 opacity-60 uppercase font-bold tracking-widest">
              No spam, ever. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;