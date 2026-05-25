import { KeyRound } from "lucide-react";

export default function MissingApiKey() {
  return (
    <div className="min-h-[50vh] flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-zinc-900 border border-zinc-800 rounded-2xl p-8 text-center flex flex-col items-center">
        <div className="w-16 h-16 bg-pink-500/10 text-pink-500 rounded-full flex items-center justify-center mb-6">
          <KeyRound size={32} />
        </div>
        <h2 className="text-xl font-bold text-white mb-3">API Key Missing</h2>
        <p className="text-zinc-400 text-sm mb-6 leading-relaxed">
          The TMDB API Key is required to fetch movies and shows. Please add
          your TMDB API Key to the environment secrets as{" "}
          <code className="bg-zinc-800 px-1 py-0.5 rounded text-zinc-300 font-mono text-xs">
            TMDB_API_KEY
          </code>
          .
        </p>
        <a
          href="https://www.themoviedb.org/documentation/api"
          target="_blank"
          rel="noreferrer"
          className="bg-pink-600 hover:bg-pink-500 text-white px-5 py-2.5 rounded-lg font-medium text-sm transition-colors"
        >
          Get TMDB API Key
        </a>
      </div>
    </div>
  );
}
