"use client";

interface Props {
  active: number;
  inactive: number;
  forks: number;
  diversity: number;
}

export default function ActivityInsights({
  active,
  inactive,
  forks,
  diversity,
}: Props) {
  return (
    <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-4">
      
      <InsightCard title="Active Repos" value={active} positive />
      <InsightCard title="Inactive Repos" value={inactive} />
      <InsightCard title="Forked Repos" value={forks} />
      <InsightCard title="Language Diversity" value={diversity} positive />

    </div>
  );
}

function InsightCard({
  title,
  value,
  positive,
}: {
  title: string;
  value: number;
  positive?: boolean;
}) {
  return (
    <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 shadow-lg text-center">
      <p className="text-zinc-400 text-sm">{title}</p>
      <p
        className={`text-2xl font-bold mt-2 text-center ${
          positive ? "text-emerald-400" : "text-white"
        }`}
      >
        {value}
      </p>
    </div>
  );
}