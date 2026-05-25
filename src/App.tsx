/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Detail from "./pages/Detail";
import Search from "./pages/Search";
import EmbedPlayer from "./pages/EmbedPlayer";

function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const isEmbed = location.pathname.startsWith('/embed');

  if (isEmbed) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen flex flex-col bg-black text-zinc-300 font-sans selection:bg-pink-500/30 selection:text-pink-200">
      <Navbar />
      <main className="flex-1">{children}</main>
      
      <footer className="border-t border-zinc-800 bg-zinc-950 py-8 mt-16 text-center text-zinc-600 text-sm">
        <p>
          © {new Date().getFullYear()} SHRAYA 🎀 STREAM. All rights
          reserved.
        </p>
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
