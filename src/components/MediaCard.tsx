import React, { useState } from "react";
import { Link } from "react-router-dom";
import { getImageUrl } from "../lib/api";
import { Pin, Play, Heart } from "lucide-react";
import type { OMDBMedia } from "../types";
import { isItemPinned, togglePin } from "../lib/favorites";

interface MediaCardProps {
  item: OMDBMedia;
  showPinButton?: boolean;
}

const MediaCard: React.FC<MediaCardProps> = ({ item, showPinButton = true }) => {
  if (
    !item ||
    (item.Type !== "movie" && item.Type !== "series" && item.Type !== "episode")
  )
    return null;

  const id = item.imdbID;
  const title = item.Title;
  const year = item.Year;
  const link = `/${item.Type === "series" ? "tv" : "movie"}/${id}`;

  const [pinned, setPinned] = useState(() => isItemPinned(id));

  const handlePin = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const newState = togglePin(item);
    setPinned(newState);
  };

  return (
    <div className="group relative flex flex-col gap-2.5">
      <Link to={link} className="block relative aspect-[2/3] rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800/80 shadow-md transition-all duration-300 group-hover:scale-[1.03] group-hover:shadow-[0_12px_30px_rgba(244,114,182,0.25)] group-hover:border-pink-500/40">
        <img
          src={getImageUrl(item.Poster)}
          alt={title}
          loading="lazy"
          className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
        />

        {/* Soft overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent opacity-60 group-hover:opacity-90 transition-opacity" />

        {/* Center Play Button on Hover */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 scale-90 group-hover:scale-100 pointer-events-none">
          <div className="w-12 h-12 rounded-full bg-pink-500/90 text-white flex items-center justify-center shadow-lg shadow-pink-500/40 backdrop-blur-sm pl-0.5">
            <Play size={20} className="fill-white" />
          </div>
        </div>

        {/* Top Badges: Type & Pin */}
        <div className="absolute top-2.5 inset-x-2.5 flex items-center justify-between z-10">
          <span className="text-[11px] font-semibold px-2.5 py-0.5 bg-black/60 backdrop-blur-md rounded-full text-pink-200 border border-pink-500/20 uppercase tracking-wider">
            {item.Type === "series" ? "TV Series" : "Movie"}
          </span>

          {showPinButton && (
            <button
              onClick={handlePin}
              title={pinned ? "Remove from Shraya's Board" : "Pin to Shraya's Board"}
              className={`p-2 rounded-full backdrop-blur-md transition-all duration-200 ${
                pinned
                  ? "bg-pink-500 text-white shadow-lg shadow-pink-500/40 scale-110"
                  : "bg-black/50 text-zinc-300 hover:text-white hover:bg-pink-500/70 hover:scale-110 opacity-0 group-hover:opacity-100"
              }`}
            >
              {pinned ? <Heart size={14} className="fill-white" /> : <Pin size={14} />}
            </button>
          )}
        </div>

        {/* Bottom Title snippet on card */}
        <div className="absolute inset-x-0 bottom-0 p-3 z-10 flex flex-col justify-end">
          <span className="text-zinc-300 text-xs font-mono font-medium drop-shadow">
            {year}
          </span>
        </div>
      </Link>

      {/* Card Metadata */}
      <div className="px-1">
        <Link to={link}>
          <h3 className="text-zinc-100 font-medium text-sm line-clamp-1 group-hover:text-pink-400 transition-colors leading-snug">
            {title}
          </h3>
        </Link>
        <p className="text-zinc-500 text-xs mt-0.5 flex items-center gap-1.5">
          <span>{year}</span>
          <span>•</span>
          <span className="text-zinc-400">Watch Now</span>
        </p>
      </div>
    </div>
  );
};

export default MediaCard;
