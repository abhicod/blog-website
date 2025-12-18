import React from 'react';
import { Link } from 'react-router-dom';
import { HiPlus } from 'react-icons/hi';

function Header() {
  return (
    <header className="sticky top-0 z-50 bg-black/80 backdrop-blur-xl border-b border-gray-800">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-yellow-500 rounded-xl flex items-center justify-center font-bold text-black text-xl font-serif">
            B
          </div>
          <h1 className="text-xl font-semibold text-white font-serif tracking-tight">
            Blog<span className="text-amber-400">Verse</span>
          </h1>
        </Link>

        <Link
          to="/add-blog"
          className="flex items-center gap-2 bg-gradient-to-r from-amber-400 to-yellow-500 text-black px-5 py-2.5 rounded-lg font-semibold text-sm hover:shadow-lg hover:shadow-amber-500/20 transition-all hover:-translate-y-0.5"
        >
          <HiPlus className="text-lg" />
          <span className="hidden sm:inline">New Post</span>
        </Link>
      </div>
    </header>
  );
}

export default Header;
