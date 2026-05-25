import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { watchmodeAutocomplete } from "../lib/api";
import MediaCard from "../components/MediaCard";
import type { OMDBMedia } from "../types";
import { Loader2 } from "lucide-react";

export default function Search() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";

  const [results, setResults] = useState<OMDBMedia[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchResults = async () => {
      if (!query) {
        setResults([]);
        return;
      }
      setLoading(true);
      setError(null);
      try {
        const res = await watchmodeAutocomplete(query);
        const mapped: OMDBMedia[] = (res.results || []).map((r: any) => ({
          Title: r.name,
          Year: r.year?.toString() || "",
          imdbID: r.imdb_id,
          Type: r.type === "tv_series" || r.type === "tv" ? "series" : "movie",
          Poster: r.image_url
        }));
        setResults(mapped);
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
      <div className="min-h-[70vh] flex items-center justify-center">
        <Loader2 size={32} className="animate-spin text-pink-500" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 min-h-[70vh]">
      <h2 className="text-2xl font-bold text-white tracking-tight border-l-4 border-pink-500 pl-3 mb-8">
        Search Results for "{query}"
      </h2>

      {error ? (
        <div className="text-center text-zinc-500 py-12">Error: {error}</div>
      ) : results.length === 0 ? (
        <div className="text-center text-zinc-500 py-12">
          No results found for your query.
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
