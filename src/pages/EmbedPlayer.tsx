import { useParams } from 'react-router-dom';

export default function EmbedPlayer({ type }: { type: 'movie' | 'tv' }) {
  const { id, season, episode } = useParams();

  const playerUrl =
    type === 'movie'
      ? `https://vidlink.pro/movie/${id}`
      : `https://vidlink.pro/tv/${id}/${season}/${episode}`;

  return (
    <div className="w-screen h-screen bg-black overflow-hidden flex items-center justify-center m-0 p-0 absolute inset-0">
      <iframe
        src={playerUrl}
        allowFullScreen
        allow="autoplay; fullscreen; picture-in-picture; encrypted-media; clipboard-write"
        className="w-full h-full border-0 absolute inset-0"
        title="Video Player"
      ></iframe>
    </div>
  );
}
