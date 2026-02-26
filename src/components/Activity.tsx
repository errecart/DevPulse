"use client";

import AnimatedCounter from "./AnimatedCounter";

interface ActivityInsight {
  totalStars: number;
  topLanguage: string;
  activeReposCount: number;
  totalRepos: number;
}

const Activity = ({
  totalStars,
  topLanguage,
  activeReposCount,
  totalRepos,
}: ActivityInsight) => {
  return (
    <div
      className="max-w-4xl mx-auto mb-2.5 p-6 bg-zinc-900 rounded-2xl border border-zinc-800 shadow-xl"
    >
    <h3></h3>
    <section className="grid grid-cols-2  md:grid-cols-4 gap-6 text-center">
        <div>
          <p className="text-2xl font-bold text-white">
            <AnimatedCounter value={totalStars} />
          </p>
          <span className="text-sm text-zinc-500">Total Stars</span>
        </div>

        <div>
          <p className="text-2xl font-bold text-white">
            {topLanguage}
          </p>
          <span className="text-sm text-zinc-500">Top Language</span>
        </div>

        <div>
          <p className="text-2xl font-bold text-white">
            <AnimatedCounter value={activeReposCount} />
          </p>
          <span className="text-sm text-zinc-500">Active Repos</span>
        </div>

        <div>
          <p className="text-2xl font-bold text-white">
            <AnimatedCounter value={totalRepos} />
          </p>
          <span className="text-sm text-zinc-500">Original Repos</span>
        </div>
    </section>   
    </div>
  );
};

export default Activity;
