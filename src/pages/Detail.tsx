import { useEffect, useState } from "react";
import { useParams, useLocation } from "react-router-dom";
import { omdbFetch, getImageUrl, watchmodeDetails } from "../lib/api";
import { Loader2, Star, Calendar, Clock, Play, Code, Copy, Check, Tv } from "lucide-react";
import type { OMDBDetail } from "../types";

export default function Detail({ type }: { type: "movie" | "tv" }) {
  const { id } = useParams();
  const [data, setData] = useState<OMDBDetail | null>(null);
  const [sources, setSources] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // TV specific state
  const [season, setSeason] = useState<number>(1);
  const [episode, setEpisode] = useState<number>(1);
  const [seasonDetails, setSeasonDetails] = useState<any>(null);

  useEffect(() => {
    const fetchDetail = async () => {
      setLoading(true);
      try {
        const res = await omdbFetch({ i: id as string, plot: "full" });
        setData(res as OMDBDetail);
        if (res.Type === "series" && res.totalSeasons) {
          setSeason(1);
        }
        
        // Also fetch Watchmode sources
        try {
          const wmRes = await watchmodeDetails(id as string);
          if (wmRes.sources) {
            setSources(wmRes.sources);
          }
        } catch (wmErr) {
          console.error("Watchmode fetch failed:", wmErr);
        }

      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchDetail();
  }, [id, type]);

  useEffect(() => {
    if (data?.Type === "series" && season !== null) {
      const fetchSeason = async () => {
        try {
          const res = await omdbFetch({
            i: id as string,
            Season: String(season),
          });
          setSeasonDetails(res);
          if (res.Episodes && res.Episodes.length > 0) {
            setEpisode(Number(res.Episodes[0].Episode));
          }
        } catch (err: any) {
          console.error("Failed to load season details", err);
        }
      };
      fetchSeason();
    }
  }, [season, id, data]);

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <Loader2 size={32} className="animate-spin text-pink-500" />
      </div>
    );
  }

  if (error || !data)
    return <div className="p-8 text-center text-zinc-400">Error: {error}</div>;

  const playerUrl =
    type === "movie"
      ? `https://vidlink.pro/movie/${id}`
      : `https://vidlink.pro/tv/${id}/${season}/${episode}`;

  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://shraya-stream.com';
  const iframeCode = type === 'movie' 
    ? `<iframe src="${origin}/embed/movie/${id}" frameborder="0" allowfullscreen></iframe>`
    : `<iframe src="${origin}/embed/tv/${id}/${season}/${episode}" frameborder="0" allowfullscreen></iframe>`;

  const copyIframe = () => {
    navigator.clipboard.writeText(iframeCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const title = data.Title;
  const year = data.Year;
  const runtime = data.Runtime;

  const totalSeasons = Number(data.totalSeasons) || 0;
  const seasonsList = Array.from({ length: totalSeasons }, (_, i) => i + 1);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Player Section */}
      <div className="w-full aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl mb-8 border border-zinc-800 relative z-10">
        <iframe
          src={playerUrl}
          allowFullScreen
          allow="autoplay; fullscreen; picture-in-picture; encrypted-media; clipboard-write"
          className="w-full h-full border-0 relative z-10"
          title="Video Player"
        ></iframe>
      </div>

      {/* Embed Code Snippet Output */}
      <div className="mb-10 bg-zinc-900 border border-zinc-800 rounded-xl p-4 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="flex items-center gap-3 w-full overflow-hidden">
          <Code className="text-zinc-500 shrink-0" size={20} />
          <code className="text-xs text-pink-300 font-mono whitespace-nowrap overflow-hidden text-ellipsis">
            {iframeCode}
          </code>
        </div>
        <button
          onClick={copyIframe}
          className="shrink-0 flex items-center gap-2 px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white text-sm font-medium rounded-lg transition-colors border border-zinc-700"
        >
          {copied ? <Check size={16} className="text-green-400" /> : <Copy size={16} />}
          {copied ? "Copied!" : "Copy Embed"}
        </button>
      </div>

      {/* TV Controls */}
      {data.Type === "series" && totalSeasons > 0 && (
        <div className="mb-10 bg-zinc-900 border border-zinc-800 rounded-2xl p-6 relative z-20">
          <h3 className="text-lg font-bold text-white mb-4">Episodes</h3>
          <div className="flex flex-col md:flex-row gap-6">
            <div className="w-full md:w-1/4">
              <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                Season
              </label>
              <select
                className="w-full bg-black text-white border border-zinc-800 rounded-lg p-3 outline-none focus:border-pink-500"
                value={season}
                onChange={(e) => setSeason(Number(e.target.value))}
              >
                {seasonsList.map((s) => (
                  <option key={s} value={s}>
                    Season {s}
                  </option>
                ))}
              </select>
            </div>

            <div className="w-full md:w-3/4 flex-1">
              <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                Episode
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                {seasonDetails?.Episodes ? (
                  seasonDetails.Episodes.map((ep: any) => (
                    <button
                      key={ep.Episode}
                      onClick={() => setEpisode(Number(ep.Episode))}
                      className={`flex items-center gap-2 p-3 rounded-lg text-left transition-colors border ${episode === Number(ep.Episode) ? "bg-pink-500/10 border-pink-500/50 text-pink-100" : "bg-zinc-950 border-zinc-800 text-zinc-400 hover:bg-zinc-800 hover:text-white"}`}
                    >
                      <span className="font-mono text-sm w-6">
                        {ep.Episode}.
                      </span>
                      <span className="text-sm truncate flex-1">
                        {ep.Title}
                      </span>
                      {episode === Number(ep.Episode) && (
                        <Play size={14} className="text-pink-500 shrink-0 ml-1" />
                      )}
                    </button>
                  ))
                ) : (
                  <div className="col-span-full py-4 text-center text-zinc-500 text-sm">
                    Loading episodes...
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Details Section */}
      <div className="flex flex-col md:flex-row gap-8">
        <div className="w-48 shrink-0 mx-auto md:mx-0">
          <img
            src={getImageUrl(data.Poster)}
            alt={title}
            className="w-full rounded-xl shadow-2xl border border-zinc-800"
          />
        </div>
        <div className="flex-1 space-y-4">
          <h1 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
            {title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-sm text-zinc-400">
            <span className="flex items-center gap-1.5">
              <Calendar size={16} className="text-pink-500" /> {year}
            </span>
            <span className="flex items-center gap-1.5">
              <Star size={16} className="text-yellow-400 fill-yellow-400" />{" "}
              {data.imdbRating} / 10
            </span>
            {runtime && runtime !== "N/A" && (
              <span className="flex items-center gap-1.5">
                <Clock size={16} className="text-blue-400" /> {runtime}
              </span>
            )}
          </div>
          <div className="flex flex-wrap gap-2 pt-2">
            {data.Genre?.split(",").map((g: string) => (
              <span
                key={g}
                className="bg-zinc-900 border border-zinc-800 text-zinc-300 px-3 py-1 rounded-full text-xs font-medium tracking-wide shadow-sm"
              >
                {g.trim()}
              </span>
            ))}
          </div>
          <p className="text-zinc-300 leading-relaxed max-w-3xl pt-4 text-lg">
            {data.Plot}
          </p>
          <div className="pt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm text-zinc-400 border-t border-zinc-800/50 mt-6 pt-6">
            <div>
              <strong className="block text-zinc-500 uppercase tracking-wider text-xs mb-1">Director</strong>
              <span className="text-zinc-200">{data.Director}</span>
            </div>
            <div>
              <strong className="block text-zinc-500 uppercase tracking-wider text-xs mb-1">Cast</strong>
              <span className="text-zinc-200 leading-relaxed">{data.Actors}</span>
            </div>
          </div>
          
          {sources.length > 0 && (
            <div className="pt-6 border-t border-zinc-800/50 mt-6 pt-6">
              <strong className="block text-zinc-500 uppercase tracking-wider text-xs mb-3">Official Streaming Platforms</strong>
              <div className="flex flex-wrap gap-3">
                {Array.from(new Map(sources.map(s => [s.name, s])).values()).map((source: any, i) => (
                  <a 
                    key={i} 
                    href={source.web_url} 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 hover:border-pink-500/50 text-white px-4 py-2 rounded-xl transition-all hover:bg-zinc-800 shadow-sm"
                  >
                    <Tv size={16} className="text-pink-400" />
                    <span className="text-sm font-medium">{source.name}</span>
                    {source.type === "sub" && <span className="bg-pink-500/10 text-pink-400 text-[10px] px-1.5 py-0.5 rounded font-bold ml-1 uppercase">Sub</span>}
                    {source.type === "free" && <span className="bg-green-500/10 text-green-400 text-[10px] px-1.5 py-0.5 rounded font-bold ml-1 uppercase">Free</span>}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
