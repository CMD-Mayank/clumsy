import React from "react";
import { Link } from "react-router-dom";
import { getImageUrl } from "../lib/api";
import { Star } from "lucide-react";
import type { OMDBMedia } from "../types";

interface MediaCardProps {
  item: OMDBMedia;
}

const MediaCard: React.FC<MediaCardProps> = ({ item }) => {
  if (
    !item ||
    (item.Type !== "movie" && item.Type !== "series" && item.Type !== "episode")
  )
    return null;

  const id = item.imdbID;
  const title = item.Title;
  const year = item.Year;
  // We don't get rating from the summary list in OMDB, so just omit it or show type

  const link = `/${item.Type === "series" ? "tv" : "movie"}/${id}`;

  return (
    <Link to={link} className="group flex flex-col gap-2">
      <div className="relative aspect-[2/3] rounded-lg overflow-hidden bg-zinc-800 transition-transform duration-300 group-hover:scale-105 group-hover:shadow-[0_0_15px_rgba(239,68,68,0.3)]">
        <img
          src={getImageUrl(item.Poster)}
          alt={title}
          loading="lazy"
          className="w-full h-full object-cover transition-opacity duration-300 group-hover:opacity-80"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-3 pt-12 flex items-end justify-between transition-opacity">
          <span className="text-white font-medium text-sm flex items-center gap-1.5 drop-shadow-md">
            {/* OMDB list view hides rating, could add a placeholder or leave empty. We only have Year. */}
          </span>
          <span className="text-zinc-300 text-xs font-semibold px-2 py-0.5 bg-zinc-800/80 rounded backdrop-blur-sm uppercase ring-1 ring-white/10">
            {item.Type === "movie" ? "Movie" : "TV"}
          </span>
        </div>
      </div>
      <div>
        <h3 className="text-white font-medium text-sm truncate group-hover:text-red-400 transition-colors">
          {title}
        </h3>
        <p className="text-zinc-500 text-xs">{year}</p>
      </div>
    </Link>
  );
};

export default MediaCard;
