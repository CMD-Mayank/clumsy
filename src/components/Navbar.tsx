import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, Menu, Tv, Film } from "lucide-react";

export default function Navbar() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
      setQuery("");
    }
  };

  return (
    <header className="bg-zinc-900 border-b border-zinc-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link
            to="/"
            className="text-pink-500 font-bold text-2xl tracking-tighter flex items-center gap-2"
          >
            <span className="bg-pink-500 text-white px-2 py-1 rounded">
              SHRAYA 🎀
            </span>
            STREAM
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-zinc-300 font-medium tracking-tight">
            <Link
              to="/"
              className="hover:text-white transition group flex items-center gap-2"
            >
              <Film
                size={18}
                className="text-zinc-500 group-hover:text-pink-400"
              />{" "}
              Movies
            </Link>
            <Link
              to="/"
              className="hover:text-white transition group flex items-center gap-2"
            >
              <Tv
                size={18}
                className="text-zinc-500 group-hover:text-pink-400"
              />{" "}
              Web Series
            </Link>
          </nav>
        </div>

        <form onSubmit={handleSearch} className="relative hidden md:block w-72">
          <input
            type="text"
            placeholder="Search movies, tv shows..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-zinc-800 text-white rounded-full pl-10 pr-4 py-2 border border-zinc-700 focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-colors placeholder-zinc-500"
          />
          <Search size={18} className="absolute left-3 top-2.5 text-zinc-500" />
        </form>

        <button className="md:hidden text-zinc-300 hover:text-white">
          <Menu size={24} />
        </button>
      </div>
    </header>
  );
}
