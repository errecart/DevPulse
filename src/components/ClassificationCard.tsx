"use client";

interface Props {
  title: string;
  description: string;
  level: "high" | "medium" | "low";
}

export default function ClassificationCard({
  title,
  description,
  level,
}: Props) {
  const color =
    level === "high"
      ? "text-emerald-400"
      : level === "medium"
      ? "text-yellow-400"
      : "text-zinc-400";

  return (
    <div className="max-w-4xl mx-auto  p-6 bg-zinc-900 rounded-2xl border border-zinc-800 shadow-xl">
      <h3 className={`text-xl font-semibold ${color}`}>
        {title}
      </h3>
      <p className="text-zinc-400 mt-2">
        {description}
      </p>
      <p className={`mt-1 font-xl  ${color}`}>
        {level}
      </p>
    </div>
  );
}