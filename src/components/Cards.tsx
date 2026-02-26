"use client";

import AnimatedCounter from "./AnimatedCounter";
import ScoreBar from "./ScoreBar";

import { GitHubUser } from "@/types/github";

interface UserCardProps {
  user: GitHubUser;
  score: number;
}

export default function UserCard({ user, score }: UserCardProps) {
  return (
    <div
      className="max-w-lg max-h-lg mx-6 bg-zinc-900 rounded-2xl p-10 shadow-xl border border-zinc-800"
    >
      <section className="flex flex-col items-center text-center">
        <img
          src={user.avatar_url}
          alt={user.login}
          className="w-28 h-28 rounded-full border-4 border-zinc-700"
        />

        <h2
          className="mt-4 text-2xl font-bold text-white"
        >
          {user.name ?? user.login}
        </h2>

        <p
          className="mt-2 text-zinc-400 text-sm"
        >
          {user.bio ?? "This user has no bio yet."}
        </p>
      </section>
      <div className="mb-6">
        <ScoreBar score={score} />
      </div>
      <section
        className="mt-6 grid grid-cols-3 text-center"
      >
        <div className="mx-1">
          <p className="text-xl font-semibold text-white">
            <AnimatedCounter value={user.public_repos} />
          </p>
          <span className="text-xs text-zinc-500">Repos</span>
        </div>

        <div className="mx-1">
          <p className="text-xl font-semibold text-white">
            <AnimatedCounter value={user.followers} />
          </p>
          <span className="text-xs text-zinc-500">Followers</span>
        </div>

        <div className="mx-1">
          <p className="text-xl font-semibold text-white">
            <AnimatedCounter value={user.following} />
          </p>
          <span className="text-xs text-zinc-500">Following</span>
        </div>
      </section>
    </div>
  )
}
