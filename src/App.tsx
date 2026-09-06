/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { ReactNode } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation, Link } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Detail from "./pages/Detail";
import Search from "./pages/Search";
import Board from "./pages/Board";
import EmbedPlayer from "./pages/EmbedPlayer";
import { Heart, Pin } from "lucide-react";

function Layout({ children }: { children: ReactNode }) {
  const location = useLocation();
  const isEmbed = location.pathname.startsWith("/embed");

  if (isEmbed) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen flex flex-col bg-zinc-950 text-zinc-300 font-sans selection:bg-pink-500/30 selection:text-pink-200">
      <Navbar />
      <main className="flex-1">{children}</main>

      <footer className="border-t border-pink-500/10 bg-zinc-950 py-10 mt-20 text-center text-zinc-500 text-xs space-y-3">
        <div className="flex items-center justify-center gap-2 text-pink-400 font-medium">
          <Heart size={14} className="fill-pink-400" />
          <span>Made with love for Shraya 🎀</span>
        </div>
        <p className="text-zinc-600">
          Your private cinema & Pinterest aesthetic watchlist • All rights reserved
        </p>
        <div className="flex items-center justify-center gap-4 text-zinc-500 pt-1">
          <Link to="/" className="hover:text-pink-300 transition-colors">
            Discover Moods
          </Link>
          <span>•</span>
          <Link to="/board" className="hover:text-pink-300 transition-colors">
            Shraya's Board 📌
          </Link>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/board" element={<Board />} />
          <Route path="/movie/:id" element={<Detail type="movie" />} />
          <Route path="/tv/:id" element={<Detail type="tv" />} />
          <Route path="/search" element={<Search />} />
          <Route path="/embed/movie/:id" element={<EmbedPlayer type="movie" />} />
          <Route path="/embed/tv/:id/:season/:episode" element={<EmbedPlayer type="tv" />} />
        </Routes>
      </Layout>
    </Router>
  );
}
