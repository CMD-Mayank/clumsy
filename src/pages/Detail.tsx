import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { omdbFetch, getImageUrl, watchmodeDetails } from "../lib/api";
import { isItemPinned, togglePin } from "../lib/favorites";
import { PINTEREST_MOODS } from "../lib/curated";
import MediaCard from "../components/MediaCard";
import {
  Loader2,
  Star,
  Calendar,
  Clock,
  Play,
  Share2,
  Copy,
  Check,
  Tv,
  Pin,
  Heart,
  Moon,
  Sun,
  Maximize2,
  ExternalLink,
  Sparkles,
} from "lucide-react";
import type { OMDBDetail, OMDBMedia } from "../types";

export default function Detail({ type }: { type: "movie" | "tv" }) {
  const { id } = useParams();
  const [data, setData] = useState<OMDBDetail | null>(null);
  const [sources, setSources] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [cinemaMode, setCinemaMode] = useState(false);
  const [pinned, setPinned] = useState(false);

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
        setPinned(isItemPinned(id as string));

        if (res.Type === "series" && res.totalSeasons) {
          setSeason(1);
        }

        // Fetch Watchmode sources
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
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-3">
        <Loader2 size={36} className="animate-spin text-pink-500" />
        <p className="text-pink-300/80 text-sm font-medium">Getting popcorn & cinema ready...</p>
      </div>
    );
  }

  if (error || !data)
    return (
      <div className="max-w-md mx-auto my-20 p-8 text-center bg-zinc-900 border border-zinc-800 rounded-3xl space-y-4">
        <p className="text-zinc-300">Oops! Couldn't load movie details.</p>
        <Link
          to="/"
          className="inline-block px-5 py-2 rounded-full bg-pink-500 text-white text-sm font-medium"
        >
          Return to Cinema
        </Link>
      </div>
    );

  const playerUrl =
    type === "movie"
      ? `https://vidlink.pro/movie/${id}`
      : `https://vidlink.pro/tv/${id}/${season}/${episode}`;

  const origin =
    typeof window !== "undefined"
      ? window.location.origin
      : "https://shraya-stream.com";

  const iframeCode =
    type === "movie"
      ? `<iframe src="${origin}/embed/movie/${id}" frameborder="0" allowfullscreen></iframe>`
      : `<iframe src="${origin}/embed/tv/${id}/${season}/${episode}" frameborder="0" allowfullscreen></iframe>`;

  const copyIframe = () => {
    navigator.clipboard.writeText(iframeCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleTogglePin = () => {
    const item: OMDBMedia = {
      Title: data.Title,
      Year: data.Year,
      imdbID: data.imdbID,
      Type: data.Type === "series" ? "series" : "movie",
      Poster: data.Poster,
    };
    const newState = togglePin(item);
    setPinned(newState);
  };

  const title = data.Title;
  const year = data.Year;
  const runtime = data.Runtime;
  const totalSeasons = Number(data.totalSeasons) || 0;
  const seasonsList = Array.from({ length: totalSeasons }, (_, i) => i + 1);

  // Suggested similar aesthetic movies
  const suggestedItems = PINTEREST_MOODS[0].items
    .filter((m) => m.imdbID !== data.imdbID)
    .slice(0, 6);

  return (
    <div className={`transition-all duration-500 ${cinemaMode ? "bg-black py-4" : "py-8"}`}>
      <div className="max-w-6xl mx-auto px-4 space-y-8">
        {/* Cinema Mode Switcher & Quick Actions Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/"
            className="text-xs text-zinc-400 hover:text-pink-300 transition-colors flex items-center gap-1.5"
          >
            <span>← Back to Moods</span>
          </Link>

          <div className="flex items-center gap-2">
            {/* Pin to Board Button */}
            <button
              onClick={handleTogglePin}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all shadow-sm ${
                pinned
                  ? "bg-pink-500 text-white shadow-pink-500/30"
                  : "bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white hover:border-pink-500/40"
              }`}
            >
              {pinned ? (
                <>
                  <Heart size={14} className="fill-white" />
                  <span>Saved on Shraya's Board 📌</span>
                </>
              ) : (
                <>
                  <Pin size={14} className="text-pink-400" />
                  <span>Pin to Board</span>
                </>
              )}
            </button>

            {/* Cinema Mode Toggle */}
            <button
              onClick={() => setCinemaMode(!cinemaMode)}
              title="Toggle Cinema Ambient Mode"
              className={`flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-medium transition-all ${
                cinemaMode
                  ? "bg-purple-600 text-white shadow-lg shadow-purple-600/30"
                  : "bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white"
              }`}
            >
              {cinemaMode ? <Sun size={14} /> : <Moon size={14} />}
              <span>{cinemaMode ? "Exit Cinema Mode" : "Cinema Mode"}</span>
            </button>

            {/* Direct Open in New Tab */}
            <a
              href={playerUrl}
              target="_blank"
              rel="noreferrer"
              title="Open video player directly in a new tab"
              className="p-2 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-pink-500/40 transition-all"
            >
              <ExternalLink size={15} />
            </a>

            {/* Share / Embed button */}
            <button
              onClick={() => setShowShareModal(!showShareModal)}
              title="Share or Embed"
              className="p-2 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white transition-all"
            >
              <Share2 size={15} />
            </button>
          </div>
        </div>

        {/* Video Player Box with Ambient Glow */}
        <div className="relative">
          {/* Ambient Glow for Cinema Mode */}
          <div
            className={`absolute inset-0 bg-pink-500/10 blur-[80px] rounded-3xl pointer-events-none transition-opacity duration-700 ${
              cinemaMode ? "opacity-100" : "opacity-30"
            }`}
          />

          <div className="w-full aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl border border-zinc-800/80 relative z-10">
            <iframe
              src={playerUrl}
              allowFullScreen
              allow="autoplay; fullscreen; picture-in-picture; encrypted-media; clipboard-write"
              className="w-full h-full border-0 relative z-10"
              title="Video Player"
            ></iframe>
          </div>
        </div>

        {/* Discreet Share/Embed Modal */}
        {showShareModal && (
          <div className="bg-zinc-900/90 border border-pink-500/30 rounded-2xl p-5 space-y-3 backdrop-blur-md">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-pink-300 uppercase tracking-wider">
                Embed / Share Video Player
              </span>
              <button
                onClick={() => setShowShareModal(false)}
                className="text-zinc-500 hover:text-white text-xs"
              >
                ✕ Close
              </button>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-black/60 border border-zinc-800 rounded-xl px-3 py-2 flex-1 overflow-hidden">
                <code className="text-xs text-pink-300 font-mono whitespace-nowrap overflow-hidden text-ellipsis block">
                  {iframeCode}
                </code>
              </div>
              <button
                onClick={copyIframe}
                className="shrink-0 flex items-center gap-1.5 px-4 py-2 bg-pink-500 hover:bg-pink-400 text-white text-xs font-semibold rounded-xl transition-all"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? "Copied!" : "Copy Link"}
              </button>
            </div>
          </div>
        )}

        {/* TV Series Episode Selector */}
        {data.Type === "series" && totalSeasons > 0 && (
          <div className="bg-zinc-950/80 border border-pink-500/20 rounded-3xl p-6 relative z-20 space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Tv size={18} className="text-pink-400" />
                <span>Season & Episode Selector</span>
              </h3>
              <span className="text-xs text-zinc-400">
                Playing S{season} : E{episode}
              </span>
            </div>

            <div className="flex flex-col md:flex-row gap-6">
              <div className="w-full md:w-1/4">
                <label className="block text-xs font-semibold text-pink-300/80 uppercase tracking-wider mb-2">
                  Select Season
                </label>
                <select
                  className="w-full bg-zinc-900 text-white border border-zinc-800 rounded-xl p-3 outline-none focus:border-pink-500 text-sm"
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
                <label className="block text-xs font-semibold text-pink-300/80 uppercase tracking-wider mb-2">
                  Choose Episode
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                  {seasonDetails?.Episodes ? (
                    seasonDetails.Episodes.map((ep: any) => (
                      <button
                        key={ep.Episode}
                        onClick={() => setEpisode(Number(ep.Episode))}
                        className={`flex items-center gap-2 p-3 rounded-xl text-left transition-all border text-xs ${
                          episode === Number(ep.Episode)
                            ? "bg-pink-500/20 border-pink-500 text-pink-200 font-semibold shadow-sm"
                            : "bg-zinc-900/90 border-zinc-800/80 text-zinc-400 hover:bg-zinc-800 hover:text-white"
                        }`}
                      >
                        <span className="font-mono text-pink-400 font-bold w-5">
                          {ep.Episode}.
                        </span>
                        <span className="truncate flex-1 font-medium">{ep.Title}</span>
                        {episode === Number(ep.Episode) && (
                          <Play size={13} className="text-pink-400 fill-pink-400 shrink-0 ml-1" />
                        )}
                      </button>
                    ))
                  ) : (
                    <div className="col-span-full py-6 text-center text-zinc-500 text-xs">
                      Loading episodes for Season {season}...
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Movie/Show Aesthetic Info Section */}
        <div className="flex flex-col md:flex-row gap-8 bg-zinc-950/60 border border-zinc-800/80 rounded-3xl p-6 md:p-8">
          <div className="w-48 shrink-0 mx-auto md:mx-0">
            <img
              src={getImageUrl(data.Poster)}
              alt={title}
              className="w-full rounded-2xl shadow-xl border border-pink-500/20"
            />
          </div>

          <div className="flex-1 space-y-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/10 text-pink-400 font-medium text-xs border border-pink-500/20">
                <Sparkles size={12} />
                <span>{data.Type === "series" ? "TV Series" : "Feature Film"}</span>
              </div>

              <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
                {title}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs md:text-sm text-zinc-400">
              <span className="flex items-center gap-1.5">
                <Calendar size={15} className="text-pink-400" /> {year}
              </span>
              <span className="flex items-center gap-1.5">
                <Star size={15} className="text-yellow-400 fill-yellow-400" />{" "}
                {data.imdbRating} / 10
              </span>
              {runtime && runtime !== "N/A" && (
                <span className="flex items-center gap-1.5">
                  <Clock size={15} className="text-pink-300" /> {runtime}
                </span>
              )}
            </div>

            {/* Genre Pills */}
            <div className="flex flex-wrap gap-2 pt-1">
              {data.Genre?.split(",").map((g: string) => (
                <span
                  key={g}
                  className="bg-pink-500/10 border border-pink-500/20 text-pink-200 px-3 py-1 rounded-full text-xs font-medium tracking-wide shadow-sm"
                >
                  {g.trim()}
                </span>
              ))}
            </div>

            {/* Plot */}
            <p className="text-zinc-300 leading-relaxed pt-2 text-sm md:text-base">
              {data.Plot}
            </p>

            {/* Credits */}
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-zinc-400 border-t border-zinc-800/80 mt-4">
              <div>
                <strong className="block text-zinc-500 uppercase tracking-wider text-[11px] mb-1">
                  Director
                </strong>
                <span className="text-zinc-200">{data.Director}</span>
              </div>
              <div>
                <strong className="block text-zinc-500 uppercase tracking-wider text-[11px] mb-1">
                  Starring
                </strong>
                <span className="text-zinc-200 leading-relaxed">{data.Actors}</span>
              </div>
            </div>

            {/* Official Sources from Watchmode */}
            {sources.length > 0 && (
              <div className="pt-4 border-t border-zinc-800/80 mt-4">
                <strong className="block text-zinc-500 uppercase tracking-wider text-[11px] mb-2.5">
                  Official Streaming Platforms (Watchmode)
                </strong>
                <div className="flex flex-wrap gap-2">
                  {Array.from(new Map(sources.map((s) => [s.name, s])).values()).map(
                    (source: any, i) => (
                      <a
                        key={i}
                        href={source.web_url}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 hover:border-pink-500/50 text-white px-3.5 py-1.5 rounded-xl text-xs transition-all hover:bg-zinc-800 shadow-sm"
                      >
                        <Tv size={14} className="text-pink-400" />
                        <span className="font-medium">{source.name}</span>
                        {source.type === "sub" && (
                          <span className="bg-pink-500/10 text-pink-400 text-[9px] px-1.5 py-0.5 rounded font-bold uppercase">
                            Sub
                          </span>
                        )}
                        {source.type === "free" && (
                          <span className="bg-green-500/10 text-green-400 text-[9px] px-1.5 py-0.5 rounded font-bold uppercase">
                            Free
                          </span>
                        )}
                      </a>
                    )
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* You Might Also Love */}
        <section className="space-y-6 pt-6">
          <div className="flex items-center justify-between border-b border-zinc-800/80 pb-4">
            <div>
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <span>You Might Also Love</span>
                <Sparkles size={16} className="text-pink-400" />
              </h3>
              <p className="text-zinc-400 text-xs mt-1">More aesthetic pins for movie night</p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {suggestedItems.map((item, index) => (
              <MediaCard key={`related-${item.imdbID}-${index}`} item={item} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
