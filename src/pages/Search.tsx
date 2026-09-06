import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { watchmodeAutocomplete, omdbFetch } from "../lib/api";
import MediaCard from "../components/MediaCard";
import type { OMDBMedia } from "../types";
import { Loader2, Search as SearchIcon, Sparkles } from "lucide-react";
import { PINTEREST_MOODS } from "../lib/curated";

export default function Search() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";

  const [results, setResults] = useState<OMDBMedia[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchResults = async () => {
      if (!query.trim()) {
        setResults([]);
        return;
      }
      setLoading(true);
      setError(null);
      try {
        // Try Watchmode first
        let items: OMDBMedia[] = [];
        try {
          const res = await watchmodeAutocomplete(query);
          if (res.results && res.results.length > 0) {
            items = res.results.map((r: any) => ({
              Title: r.name,
              Year: r.year?.toString() || "",
              imdbID: r.imdb_id,
              Type: r.type === "tv_series" || r.type === "tv" ? "series" : "movie",
              Poster: r.image_url,
            }));
          }
        } catch (wmErr) {
          console.warn("Watchmode search error, falling back to OMDB", wmErr);
        }

        // If Watchmode returned few or no items, fallback to OMDB search
        if (items.length === 0) {
          try {
            const omdbRes = await omdbFetch({ s: query });
            if (omdbRes.Search && omdbRes.Search.length > 0) {
              items = omdbRes.Search;
            }
          } catch (omdbErr) {
            console.warn("OMDB fallback search error", omdbErr);
          }
        }

        // Filter out items without valid imdbID
        const validItems = items.filter((item) => item.imdbID);
        setResults(validItems);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchResults();
  }, [query]);

  if (loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-3">
        <Loader2 size={32} className="animate-spin text-pink-500" />
        <p className="text-zinc-400 text-sm">Searching cinema vault...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 min-h-[70vh] space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800/80 pb-5">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs text-pink-400 font-semibold tracking-wider uppercase mb-1">
            <SearchIcon size={14} />
            <span>Search Results</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
            Showing results for <span className="text-pink-400">"{query}"</span>
          </h1>
        </div>

        {results.length > 0 && (
          <span className="text-xs bg-zinc-900 border border-zinc-800 px-3 py-1 rounded-full text-zinc-400">
            {results.length} titles found
          </span>
        )}
      </div>

      {error ? (
        <div className="text-center text-zinc-500 py-16 bg-zinc-900/30 rounded-3xl border border-zinc-800">
          <p>Couldn't complete search. Please try a different query.</p>
        </div>
      ) : results.length === 0 ? (
        <div className="text-center py-16 px-4 bg-zinc-900/30 rounded-3xl border border-zinc-800/80 max-w-md mx-auto space-y-4">
          <div className="w-12 h-12 rounded-full bg-pink-500/10 text-pink-400 mx-auto flex items-center justify-center">
            <SearchIcon size={20} />
          </div>
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-white">No exact matches found</h3>
            <p className="text-zinc-400 text-xs">
              Try searching for title names like "La La Land", "Barbie", or browse our curated moods!
            </p>
          </div>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-pink-500 text-white text-xs font-semibold hover:bg-pink-400 transition-all shadow-md shadow-pink-500/20"
          >
            <Sparkles size={14} />
            Browse Pinterest Moods
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {results.map((item, index) => (
            <MediaCard key={`${item.imdbID}-${index}`} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
