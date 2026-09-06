import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import MediaCard from "../components/MediaCard";
import { PINTEREST_MOODS } from "../lib/curated";
import { Sparkles, Heart, Pin, Film, Tv, Compass, ArrowRight, Search, Flame } from "lucide-react";

export default function Home() {
  const [selectedMoodId, setSelectedMoodId] = useState<string>("all");
  const navigate = useNavigate();

  const activeMoods =
    selectedMoodId === "all"
      ? PINTEREST_MOODS
      : PINTEREST_MOODS.filter((m) => m.id === selectedMoodId);

  const aestheticTags = [
    { label: "Cozy Rom-Coms", query: "romance" },
    { label: "Studio Ghibli", query: "ghibli" },
    { label: "Late Night Comfort", query: "gilmore" },
    { label: "Paris & Romance", query: "paris" },
    { label: "Nostalgic High School", query: "clueless" },
    { label: "Autumn Vibes", query: "autumn" },
    { label: "Book Adaptations", query: "pride" },
    { label: "Feel Good Comedy", query: "comedy" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-16">
      {/* Aesthetic Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-pink-950/30 via-zinc-900 to-purple-950/20 border border-pink-500/20 p-8 md:p-14 text-center">
        {/* Soft Ambient Glows */}
        <div className="absolute -top-24 -left-24 w-80 h-80 bg-pink-500/15 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-rose-500/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pink-500/15 text-pink-300 font-medium text-xs border border-pink-500/30 shadow-sm backdrop-blur-md">
            <Heart size={13} className="text-pink-400 fill-pink-400 animate-pulse" />
            <span>Curated with love for Shraya 🎀</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Your Private Cinema & <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-rose-300 to-pink-200">
              Aesthetic Mood Board.
            </span>
          </h1>

          <p className="text-zinc-300 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            A dreamy Pinterest-inspired streaming room. Tap into your favorite aesthetic moods, discover comfort watches, and pin movies to watch together.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
            <Link
              to="/board"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-pink-500 to-rose-400 hover:from-pink-400 hover:to-rose-300 text-white font-medium text-sm transition-all shadow-lg shadow-pink-500/30 hover:scale-105"
            >
              <Pin size={15} />
              <span>Open Shraya's Board</span>
            </Link>

            <a
              href="#moods"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-zinc-900/80 hover:bg-zinc-800 text-zinc-200 hover:text-white font-medium text-sm transition-all border border-zinc-700/80"
            >
              <Sparkles size={15} className="text-pink-400" />
              <span>Browse Moods</span>
            </a>
          </div>
        </div>
      </section>

      {/* Aesthetic Mood Tags Pills */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-pink-300/80 font-semibold">
          <Sparkles size={14} className="text-pink-400" />
          <span>Quick Aesthetic Tags</span>
        </div>
        <div className="flex flex-wrap gap-2.5">
          {aestheticTags.map((tag, idx) => (
            <button
              key={idx}
              onClick={() => navigate(`/search?q=${encodeURIComponent(tag.query)}`)}
              className="text-xs px-3.5 py-1.5 rounded-full bg-zinc-900/90 hover:bg-pink-500/20 text-zinc-300 hover:text-pink-200 border border-zinc-800 hover:border-pink-500/40 transition-all cursor-pointer flex items-center gap-1.5"
            >
              <span className="text-pink-400">#</span>
              <span>{tag.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Mood Selector Tabs */}
      <section id="moods" className="space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-zinc-800/80 pb-5">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs text-pink-400 font-semibold tracking-wider uppercase mb-1">
              <Compass size={14} />
              <span>Pinterest Mood Boards</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
              Curated Vibes for Tonight
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setSelectedMoodId("all")}
              className={`text-xs px-3.5 py-1.5 rounded-full font-medium transition-all ${
                selectedMoodId === "all"
                  ? "bg-pink-500 text-white shadow-md shadow-pink-500/30"
                  : "bg-zinc-900 text-zinc-400 hover:text-zinc-200 border border-zinc-800"
              }`}
            >
              All Moods ✨
            </button>
            {PINTEREST_MOODS.map((m) => (
              <button
                key={m.id}
                onClick={() => setSelectedMoodId(m.id)}
                className={`text-xs px-3.5 py-1.5 rounded-full font-medium transition-all flex items-center gap-1.5 ${
                  selectedMoodId === m.id
                    ? "bg-pink-500 text-white shadow-md shadow-pink-500/30"
                    : "bg-zinc-900 text-zinc-400 hover:text-zinc-200 border border-zinc-800"
                }`}
              >
                <span>{m.emoji}</span>
                <span>{m.name.split("&")[0].trim()}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Curated Mood Boards */}
        <div className="space-y-16">
          {activeMoods.map((mood) => (
            <div key={mood.id} className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2.5">
                    <span>{mood.emoji}</span>
                    <span>{mood.name}</span>
                  </h3>
                  <p className="text-zinc-400 text-xs md:text-sm mt-1">
                    {mood.tagline}
                  </p>
                </div>

                <button
                  onClick={() => navigate(`/search?q=${encodeURIComponent(mood.searchQuery)}`)}
                  className="text-xs text-pink-400 hover:text-pink-300 font-medium flex items-center gap-1 transition-colors"
                >
                  <span>More like this</span>
                  <ArrowRight size={13} />
                </button>
              </div>

              {/* Grid of Aesthetic Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
                {mood.items.map((item, index) => (
                  <MediaCard key={`${mood.id}-${item.imdbID}-${index}`} item={item} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Sweet Personalized Cinema Note */}
      <section className="bg-zinc-950/60 border border-pink-500/20 rounded-3xl p-8 text-center space-y-4 max-w-xl mx-auto">
        <div className="w-12 h-12 mx-auto rounded-full bg-pink-500/10 text-pink-400 flex items-center justify-center">
          <Heart size={22} className="fill-pink-400" />
        </div>
        <h3 className="text-lg font-bold text-white">Movie Date Night Ready 🍿</h3>
        <p className="text-zinc-400 text-xs leading-relaxed">
          Stream movies or entire TV shows without interruption. Choose an episode, turn on cinema mode, and enjoy with blankets and treats!
        </p>
      </section>
    </div>
  );
}
