"use client";
import { ArrowBigRight } from "lucide-react";
import React, { useState } from "react";

export default function RepoInput() {
  const [url, setUrl] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    console.log("Submitted repo:", url);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-2xl mx-auto px-4 py-6"
      aria-labelledby="repo-input-heading"
    >
      <div className="rounded-lg bg-black/80 border border-white/6 p-4">
        <div className="flex gap-3 items-center">
          <label htmlFor="repo" id="repo-input-heading" className="sr-only">
            Repository URL
          </label>

          <input
            id="repo"
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Enter repository URL or owner/repo"
            className="flex-1 bg-transparent text-white placeholder:text-white/50 border border-white/10 rounded-md px-3 py-2 focus:outline-none focus:ring-0"
            aria-label="Repository URL"
          />

          <button
            type="submit"
            className="ml-1 rounded-md bg-white text-black px-4 py-2 text-sm font-medium hover:brightness-95 transition"
            aria-label="Analyze repository"
          >
            <ArrowBigRight />
          </button>
        </div>

        <p className="mt-3 text-xs text-white/50">
          Paste a public repository URL (or use owner/repo) and press Arrow
          button.
        </p>
      </div>
    </form>
  );
}
