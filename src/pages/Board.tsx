import { Link } from "react-router-dom";
import { usePinnedPins, togglePin } from "../lib/favorites";
import MediaCard from "../components/MediaCard";
import { PINTEREST_MOODS } from "../lib/curated";
import { Heart, Sparkles, Pin, Film, ArrowRight } from "lucide-react";

export default function Board() {
  const pinnedItems = usePinnedPins();

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 space-y-12">
      {/* Board Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-pink-950/40 via-purple-950/30 to-zinc-900 border border-pink-500/20 p-8 md:p-12">
        <div className="absolute top-0 right-0 w-96 h-96 bg-pink-500/10 blur-[100px] rounded-full pointer-events-none" />
        
        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/15 text-pink-300 font-medium text-xs border border-pink-500/30">
            <Sparkles size={13} />
            <span>Curated Watchlist & Aesthetic Pins</span>
          </div>

          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-white flex items-center gap-3">
            <span>Shraya's Mood Board</span>
            <span className="text-pink-400">📌</span>
          </h1>

          <p className="text-zinc-300 text-sm md:text-base leading-relaxed">
            Your personal aesthetic cinema collection. Pin your comfort movies, cozy rom-coms, and midnight watches to stream anytime.
          </p>

          <div className="flex items-center gap-4 text-xs font-medium text-pink-300/90 pt-2">
            <span className="flex items-center gap-1.5 bg-black/40 px-3 py-1.5 rounded-full border border-pink-500/20">
              <Pin size={12} className="text-pink-400" />
              {pinnedItems.length} {pinnedItems.length === 1 ? "Pin Saved" : "Pins Saved"}
            </span>
            <span className="flex items-center gap-1.5 bg-black/40 px-3 py-1.5 rounded-full border border-pink-500/20">
              <Heart size={12} className="text-pink-400 fill-pink-400" />
              Private Collection
            </span>
          </div>
        </div>
      </div>

      {/* Pinned Items Grid or Empty State */}
      {pinnedItems.length > 0 ? (
        <section className="space-y-6">
          <div className="flex items-center justify-between border-b border-zinc-800/80 pb-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <span>Pinned by Shraya</span>
              <span className="text-xs bg-pink-500/20 text-pink-300 px-2.5 py-0.5 rounded-full font-mono">
                {pinnedItems.length}
              </span>
            </h2>
            <Link
              to="/"
              className="text-xs text-pink-400 hover:text-pink-300 flex items-center gap-1 font-medium transition-colors"
            >
              Explore More Pins <ArrowRight size={13} />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {pinnedItems.map((item, index) => (
              <MediaCard key={`${item.imdbID}-${index}`} item={item} />
            ))}
          </div>
        </section>
      ) : (
        <div className="text-center py-16 px-4 bg-zinc-900/40 rounded-3xl border border-dashed border-zinc-800 max-w-xl mx-auto space-y-5">
          <div className="w-16 h-16 mx-auto rounded-full bg-pink-500/10 text-pink-400 flex items-center justify-center border border-pink-500/20">
            <Pin size={26} className="rotate-45" />
          </div>
          <div className="space-y-2">
            <h3 className="text-lg font-bold text-white">Your board is waiting for pins!</h3>
            <p className="text-zinc-400 text-sm max-w-sm mx-auto">
              Hover over any movie poster on SHRAYA STREAM and click the cute pin icon to save it here for date nights.
            </p>
          </div>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-pink-500 hover:bg-pink-400 text-white font-medium text-sm transition-all shadow-lg shadow-pink-500/30"
          >
            <Sparkles size={15} />
            Browse Aesthetic Movies
          </Link>
        </div>
      )}

      {/* Recommended for Your Board */}
      <section className="space-y-6 pt-6">
        <div className="flex items-center justify-between border-b border-zinc-800/80 pb-4">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <span>Aesthetic Suggestions to Pin</span>
              <Sparkles size={16} className="text-pink-400" />
            </h2>
            <p className="text-zinc-400 text-xs mt-1">Curated aesthetic movies for your mood board</p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {PINTEREST_MOODS[0].items.slice(0, 6).map((item, index) => (
            <MediaCard key={`suggested-${item.imdbID}-${index}`} item={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
