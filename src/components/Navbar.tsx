import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, Menu, X, Tv, Film, Pin, Sparkles, Heart } from "lucide-react";
import { usePinnedPins } from "../lib/favorites";

export default function Navbar() {
  const [query, setQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const pinnedPins = usePinnedPins();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
      setQuery("");
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="bg-zinc-950/80 backdrop-blur-xl border-b border-pink-500/15 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-8">
          <Link
            to="/"
            className="group flex items-center gap-2 text-white font-bold text-xl tracking-tight transition-transform hover:scale-[1.02]"
          >
            <span className="bg-gradient-to-r from-pink-500 to-rose-400 text-white px-2.5 py-1 rounded-xl shadow-md shadow-pink-500/20 text-sm flex items-center gap-1">
              <span>SHRAYA</span>
              <span>🎀</span>
            </span>
            <span className="text-pink-400 font-extrabold tracking-wider text-sm">
              STREAM
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6 text-zinc-300 font-medium text-sm">
            <Link
              to="/"
              className="hover:text-pink-300 transition flex items-center gap-2 group"
            >
              <Sparkles
                size={16}
                className="text-pink-400/70 group-hover:text-pink-400 group-hover:scale-110 transition"
              />
              <span>Discover</span>
            </Link>

            <Link
              to="/search?q=movie"
              className="hover:text-pink-300 transition flex items-center gap-2 group"
            >
              <Film
                size={16}
                className="text-zinc-500 group-hover:text-pink-400 transition"
              />
              <span>Movies</span>
            </Link>

            <Link
              to="/search?q=series"
              className="hover:text-pink-300 transition flex items-center gap-2 group"
            >
              <Tv
                size={16}
                className="text-zinc-500 group-hover:text-pink-400 transition"
              />
              <span>Series</span>
            </Link>

            <Link
              to="/board"
              className="relative hover:text-pink-300 transition flex items-center gap-2 group px-3 py-1.5 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-200"
            >
              <Pin size={14} className="text-pink-400 group-hover:rotate-12 transition" />
              <span>Shraya's Board</span>
              {pinnedPins.length > 0 && (
                <span className="bg-pink-500 text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full shadow-sm">
                  {pinnedPins.length}
                </span>
              )}
            </Link>
          </nav>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="relative hidden md:block w-80">
          <input
            type="text"
            placeholder="Search cozy movies, shows, mood..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-zinc-900/90 text-white text-sm rounded-full pl-10 pr-4 py-2 border border-zinc-800 focus:outline-none focus:border-pink-500/60 focus:ring-2 focus:ring-pink-500/20 transition-all placeholder-zinc-500 shadow-inner"
          />
          <Search size={16} className="absolute left-3.5 top-2.5 text-zinc-500" />
        </form>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-2 md:hidden">
          <Link
            to="/board"
            className="p-2 rounded-full bg-pink-500/15 text-pink-400 border border-pink-500/20 relative"
          >
            <Pin size={18} />
            {pinnedPins.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-pink-500 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {pinnedPins.length}
              </span>
            )}
          </Link>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-zinc-300 hover:text-white p-2"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-zinc-950 border-b border-zinc-800 px-4 py-4 space-y-4">
          <form onSubmit={handleSearch} className="relative w-full">
            <input
              type="text"
              placeholder="Search movies, tv shows..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-zinc-900 text-white text-sm rounded-full pl-10 pr-4 py-2 border border-zinc-800 focus:outline-none focus:border-pink-500"
            />
            <Search size={16} className="absolute left-3.5 top-2.5 text-zinc-500" />
          </form>

          <div className="flex flex-col gap-2 pt-2 text-sm font-medium">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 px-3 py-2 rounded-xl text-zinc-200 hover:bg-zinc-900"
            >
              <Sparkles size={16} className="text-pink-400" />
              <span>Discover Moods</span>
            </Link>
            <Link
              to="/search?q=movie"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 px-3 py-2 rounded-xl text-zinc-200 hover:bg-zinc-900"
            >
              <Film size={16} className="text-zinc-400" />
              <span>Movies</span>
            </Link>
            <Link
              to="/search?q=series"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 px-3 py-2 rounded-xl text-zinc-200 hover:bg-zinc-900"
            >
              <Tv size={16} className="text-zinc-400" />
              <span>Web Series</span>
            </Link>
            <Link
              to="/board"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 px-3 py-2 rounded-xl text-pink-300 bg-pink-500/10 border border-pink-500/20"
            >
              <Pin size={16} className="text-pink-400" />
              <span>Shraya's Mood Board ({pinnedPins.length})</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
