import React from "react";

const Footer = () => {
  return (
    <footer className="bg-slate-900 border-t border-white/10 pt-16 pb-8 text-gray-400">
      <div className="max-w-[1200px] mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* লোগো এবং বর্ণনা */}
        <div className="col-span-1 md:col-span-1">
          <a className="text-2xl font-black tracking-tighter text-white italic mb-4 block">
            CINE<span className="text-primary">TRACK</span>
          </a>
          <p className="text-sm leading-relaxed">
            Your ultimate companion for tracking movies. Explore, save, and manage your cinematic journey with ease.
          </p>
        </div>

        {/* কুইক লিঙ্ক */}
        <div>
          <h4 className="text-white font-bold mb-4 uppercase text-xs tracking-widest">Explore</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-primary transition-colors">Trending Movies</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Top Rated</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Upcoming</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Genre List</a></li>
          </ul>
        </div>

        {/* সাপোর্ট */}
        <div>
          <h4 className="text-white font-bold mb-4 uppercase text-xs tracking-widest">Support</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-primary transition-colors">Help Center</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Contact Us</a></li>
          </ul>
        </div>

        {/* সাবস্ক্রিপশন */}
        <div>
          <h4 className="text-white font-bold mb-4 uppercase text-xs tracking-widest">Newsletter</h4>
          <p className="text-xs mb-4">Get the latest movie updates directly to your inbox.</p>
          <div className="join w-full">
            <input className="input input-sm join-item bg-slate-800 border-white/10 w-full focus:outline-none focus:border-primary" placeholder="Email" />
            <button className="btn btn-sm btn-primary join-item border-none">Join</button>
          </div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs uppercase tracking-widest">
        <p>© 2026 CineTrack. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white">Facebook</a>
          <a href="#" className="hover:text-white">Twitter</a>
          <a href="#" className="hover:text-white">Instagram</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;