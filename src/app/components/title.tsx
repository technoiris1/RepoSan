import React from "react";

export default function Heading() {
  return (
    <header className="w-full max-w-3xl mx-auto px-4 py-3">
      <div className="flex flex-col items-center text-center gap-1">
        <h1
          className="text-4xl sm:text-5xl font-extrabold text-white leading-tight"
          aria-label="RepoSan"
        >
          RepoSan
        </h1>

        <p className="mt-1 text-xs sm:text-sm text-white/60 max-w-lg">
          Minimal, focused summaries for public repositories — paste a repo URL
          and get a clear overview.
        </p>

        <div className="mt-2 flex items-center gap-3 text-xs text-white/30">
          <span className="hidden sm:inline-block h-px w-12 bg-white/6 rounded" />
          <span className="uppercase tracking-wider">
            Made with ♥ by @Manan
          </span>
          <span className="hidden sm:inline-block h-px w-12 bg-white/6 rounded" />
        </div>
      </div>
    </header>
  );
}
