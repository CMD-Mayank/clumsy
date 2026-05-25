import { useEffect, useState } from "react";
import { watchmodeAutocomplete } from "../lib/api";
import MediaCard from "../components/MediaCard";
import type { OMDBMedia } from "../types";
import { Loader2, Code2, Zap, LayoutTemplate, Layers } from "lucide-react";

export default function Home() {
  const [trendingMovies, setTrendingMovies] = useState<OMDBMedia[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await watchmodeAutocomplete("avengers");
        const mapped: OMDBMedia[] = (res.results || []).map((r: any) => ({
          Title: r.name,
          Year: r.year?.toString() || "",
          imdbID: r.imdb_id,
          Type: r.type === "tv_series" || r.type === "tv" ? "series" : "movie",
          Poster: r.image_url
        }));
        setTrendingMovies(mapped.slice(0, 12));
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://shraya-stream.com';

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-24">
      {/* Hero Section */}
      <section className="text-center max-w-4xl mx-auto space-y-6 pt-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/10 text-pink-400 font-medium text-sm border border-pink-500/20 mb-4">
          <Zap size={14} />
          <span>Fast, reliable streaming API</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white leading-tight">
          Embed movies and series <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-rose-400">
            on your website.
          </span>
        </h1>
        <p className="text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed">
          SHRAYA 🎀 STREAM provides a seamless, developer-friendly video embed service. Connect your users to thousands of movies and TV shows with a single iframe integration.
        </p>
      </section>

      {/* Features */}
      <section className="grid md:grid-cols-3 gap-6">
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 hover:border-pink-500/30 transition-colors">
          <div className="w-12 h-12 bg-pink-500/10 text-pink-400 rounded-xl flex items-center justify-center mb-4">
            <Code2 size={24} />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Simple Integration</h3>
          <p className="text-zinc-400 text-sm leading-relaxed">
            Just drop an iframe onto your webpage with the IMDB ID to get a fully functional, high-quality media player.
          </p>
        </div>
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 hover:border-pink-500/30 transition-colors">
          <div className="w-12 h-12 bg-pink-500/10 text-pink-400 rounded-xl flex items-center justify-center mb-4">
            <LayoutTemplate size={24} />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Beautiful Player</h3>
          <p className="text-zinc-400 text-sm leading-relaxed">
            A responsive HTML5 video player that scales seamlessly on mobile, tablet, and desktop devices.
          </p>
        </div>
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 hover:border-pink-500/30 transition-colors">
          <div className="w-12 h-12 bg-pink-500/10 text-pink-400 rounded-xl flex items-center justify-center mb-4">
            <Layers size={24} />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Vast Library</h3>
          <p className="text-zinc-400 text-sm leading-relaxed">
            Instant access to an ever-growing library of media. Movies, documentaries, and TV series globally.
          </p>
        </div>
      </section>

      {/* How it Works / Documentation */}
      <section className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 md:p-12 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-pink-500/10 blur-[100px] rounded-full pointer-events-none"></div>
        
        <div className="relative z-10 space-y-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold text-white mb-4">API Documentation</h2>
            <p className="text-zinc-400">
              Integrate our player directly into your application using HTML iframes. You will need the standard IMDB ID (e.g., <code className="text-pink-400">tt3896198</code>) for the media you wish to embed.
            </p>
          </div>

          <div className="space-y-8">
            <div className="space-y-3">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <span className="bg-zinc-800 text-zinc-300 text-xs px-2 py-1 rounded font-mono">GET</span> 
                Movies
              </h3>
              <p className="text-zinc-400 text-sm">To embed a movie, format the URL with the movie's IMDB ID.</p>
              <div className="bg-black border border-zinc-800 rounded-lg p-4 font-mono text-sm overflow-x-auto">
                <span className="text-zinc-500">&lt;iframe src="</span>
                <span className="text-pink-400">{origin}/embed/movie/</span>
                <span className="text-yellow-300">tt3896198</span>
                <span className="text-zinc-500">" frameborder="0" allowfullscreen&gt;&lt;/iframe&gt;</span>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <span className="bg-zinc-800 text-zinc-300 text-xs px-2 py-1 rounded font-mono">GET</span> 
                TV Shows
              </h3>
              <p className="text-zinc-400 text-sm">To embed a specific TV episode, provide the IMDB ID, season number, and episode number.</p>
              <div className="bg-black border border-zinc-800 rounded-lg p-4 font-mono text-sm overflow-x-auto">
                <span className="text-zinc-500">&lt;iframe src="</span>
                <span className="text-pink-400">{origin}/embed/tv/</span>
                <span className="text-yellow-300">tt0903747</span>
                <span className="text-pink-400">/</span>
                <span className="text-yellow-300">1</span>
                <span className="text-pink-400">/</span>
                <span className="text-yellow-300">1</span>
                <span className="text-zinc-500">" frameborder="0" allowfullscreen&gt;&lt;/iframe&gt;</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Demo Catalog Section */}
      <section>
        <div className="flex items-center justify-between mb-8">
           <div>
             <h2 className="text-2xl font-bold text-white tracking-tight">Test the Embeds</h2>
             <p className="text-zinc-400 text-sm mt-1">Click on any title to see our player UI in action.</p>
           </div>
        </div>
        
        {loading ? (
          <div className="py-12 flex justify-center">
            <Loader2 size={32} className="animate-spin text-pink-500" />
          </div>
        ) : error ? (
           <div className="text-center py-12 text-zinc-500">Error loading demo content.</div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {trendingMovies.map((movie, index) => (
              <MediaCard key={`${movie.imdbID}-${index}`} item={movie} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
