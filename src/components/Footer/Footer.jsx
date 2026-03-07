import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  // ১. ডায়নামিক ডাটা কনফিগারেশন
  const footerConfig = {
    brand: {
      name: "CINE",
      highlight: "TRACK",
      description: "Your personal cinema companion. Track, discover, and build your ultimate wishlist of movies and shows.",
    },
    sections: [
      {
        title: "Navigation",
        links: [
          { label: "Home", path: "/" },
          { label: "My Wishlist", path: "/wishlist" },
          { label: "Trending", path: "/" },
          { label: "Latest", path: "/" },
        ]
      },
      {
        title: "Support",
        links: [
          { label: "Help Center", path: "/" },
          { label: "Privacy Policy", path: "/" },
          { label: "Terms of Use", path: "/" },
          { label: "Contact Us", path: "/" },
        ]
      }
    ],
    socials: [
      { name: "Facebook", url: "#", icon: "FB" },
      { name: "Instagram", url: "#", icon: "IG" },
      { name: "Twitter", url: "#", icon: "TW" },
      { name: "YouTube", url: "#", icon: "YT" },
    ]
  };

  // ২. অটোমেটিক বছর আপডেট
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 border-t border-white/5 pt-20 pb-10 mt-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* ব্র্যান্ড সেকশন */}
          <div className="col-span-1 lg:col-span-1">
            <Link to="/" className="text-3xl font-black italic tracking-tighter text-white">
              {footerConfig.brand.name}<span className="text-primary">{footerConfig.brand.highlight}</span>
            </Link>
            <p className="mt-6 text-gray-500 leading-relaxed text-sm italic">
              "{footerConfig.brand.description}"
            </p>
          </div>

          {/* ডায়নামিক লিঙ্ক সেকশন (Looping through sections) */}
          {footerConfig.sections.map((section, idx) => (
            <div key={idx}>
              <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-8 opacity-50">
                {section.title}
              </h4>
              <ul className="space-y-4">
                {section.items ? section.items.map((link, i) => ( // Fix: section.links check
                   <li key={i}></li>
                )) : section.links.map((link, i) => (
                  <li key={i}>
                    <Link to={link.path} className="text-gray-400 hover:text-primary transition-colors text-sm font-medium">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* সোশ্যাল মিডিয়া সেকশন */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-8 opacity-50">
              Follow Us
            </h4>
            <div className="flex gap-3">
              {footerConfig.socials.map((social, idx) => (
                <a 
                  key={idx} 
                  href={social.url} 
                  className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-xs font-bold text-gray-400 hover:bg-primary hover:text-white transition-all border border-white/5"
                  title={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* নিচের অংশ (Copyright & Bottom Info) */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-600 text-xs font-bold uppercase tracking-widest">
            © {currentYear} {footerConfig.brand.name}{footerConfig.brand.highlight}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="h-1 w-1 bg-primary rounded-full animate-pulse"></span>
            <span className="text-[10px] text-gray-700 font-black uppercase tracking-tighter">
              Powered by Cinematic Engine
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;