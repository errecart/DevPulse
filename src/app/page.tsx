"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Home() {
  const [username, setUsername] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();

    if (!username.trim()) return;

    router.push(`/user/${username}`);
  };

  return (
    <main className="min-h-svh flex items-center justify-center bg-black px-4">
      <div className="w-full max-w-xl text-center">

        <h1 className="text-4xl font-bold text-white mb-6">
          DevPulse
        </h1>

        <p className="text-zinc-400 mb-8">
          Analyze any public GitHub profile instantly.
        </p>

        <form
          onSubmit={handleSearch}
          className="flex gap-2"
        >
          <input
            type="text"
            placeholder="Enter GitHub username..."
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="flex-1 px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-white outline-none focus:border-purple-500 transition"
          />

          <button
            type="submit"
            className="px-6 py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-xl transition"
          >
            Analyze
          </button>
        </form>

      </div>
    </main>
  );
}