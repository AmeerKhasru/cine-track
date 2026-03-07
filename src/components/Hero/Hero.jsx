import React from 'react';

const Hero = () => {
    return (
        <div 
            className="hero min-h-[200px] max-w-[1200px] mx-auto rounded-3xl overflow-hidden relative"
            style={{
                backgroundImage: "url('https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=2070&auto=format&fit=crop')",
                backgroundPosition: 'center',
                backgroundSize: 'cover'
            }}
        >
            {/* আরও গাঢ় Overlay যাতে লেখা পরিষ্কার হয় */}
            <div className="hero-overlay bg-black/60 backdrop-brightness-75"></div>
            
            <div className="hero-content text-center z-10">
                <div className="max-w-2xl">
                    <h1 className="mb-5 text-6xl font-black tracking-tighter text-white drop-shadow-2xl">
                        TRACK YOUR <span className="text-primary">NEXT</span> BLOCKBUSTER
                    </h1>
                    
                    <p className="mb-8 text-xl text-gray-100 font-medium leading-relaxed drop-shadow-md">
                        Discover, track, and manage your ultimate movie watchlist. Your personal cinematic journey starts here.
                    </p>
                    
                </div>
            </div>
        </div>
    );
};

export default Hero;