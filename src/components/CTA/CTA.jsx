import React from 'react';

const CTA = () => {
    return (
        <div className="max-w-[1200px] mx-auto px-4 py-20">
            <div className="relative overflow-hidden bg-gradient-to-br from-indigo-700 via-primary to-purple-800 rounded-[3rem] p-12 md:p-20 text-center shadow-2xl shadow-primary/30">
                {/* ব্যাকগ্রাউন্ড ডেকোরেশন */}
                <div className="absolute top-0 left-0 w-32 h-32 bg-white/10 rounded-full -translate-x-16 -translate-y-16 blur-3xl"></div>
                <div className="absolute bottom-0 right-0 w-40 h-40 bg-black/20 rounded-full translate-x-20 translate-y-20 blur-3xl"></div>

                <div className="relative z-10 max-w-2xl mx-auto">
                    <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tighter leading-tight">
                        READY TO BUILD YOUR <br /> 
                        <span className="text-yellow-400">ULTIMATE</span> WATCHLIST?
                    </h2>
                    <p className="text-white/90 text-lg mb-10 leading-relaxed">
                        Join thousands of movie enthusiasts. Track your progress, discover hidden gems, and never miss a blockbuster again. 
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button className="btn btn-lg bg-white text-primary border-none hover:bg-slate-100 px-10 rounded-2xl font-bold text-lg shadow-lg">
                            Get Started Free
                        </button>
                        <button className="btn btn-lg btn-outline border-white text-white hover:bg-white/10 px-10 rounded-2xl font-bold text-lg">
                            Learn More
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CTA;