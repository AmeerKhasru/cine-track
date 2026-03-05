import React from "react";

const Navbar = () => {
    return (
        <div className="fixed top-0 left-0 right-0 z-50 px-4 pt-4"> 
            {/* bg-slate-900/40 ব্যবহার করা হয়েছে যা হালকা নীলচে কালো এবং স্বচ্ছ */}
            <div className="max-w-[1200px] mx-auto navbar bg-slate-900/40 backdrop-blur-lg border border-white/20 text-white shadow-xl rounded-2xl px-4 md:px-8">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost btn-circle hover:bg-white/20">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"> 
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h7" /> 
                            </svg>
                        </div>
                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content bg-slate-800/95 backdrop-blur-xl rounded-box z-[1] mt-3 w-52 p-2 shadow-2xl border border-white/10">
                            <li><a className="hover:text-primary">Homepage</a></li>
                            <li><a className="hover:text-primary">Portfolio</a></li>
                            <li><a className="hover:text-primary">About</a></li>
                        </ul>
                    </div>
                </div>
                
                <div className="navbar-center">
                    <a className="btn btn-ghost text-2xl font-bold tracking-tight">
                        Cine<span className="text-primary">Track</span>
                    </a>
                </div>
                
                <div className="navbar-end gap-2">
                    <button className="btn btn-ghost btn-circle hover:bg-white/20">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> 
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /> 
                        </svg>
                    </button>
                    <button className="btn btn-ghost btn-circle hover:bg-white/20">
                        <div className="indicator">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> 
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /> 
                            </svg>
                            <span className="badge badge-xs badge-primary indicator-item"></span>
                        </div>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Navbar;