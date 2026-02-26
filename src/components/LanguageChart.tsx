"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Cell } from "recharts";

import { motion } from "framer-motion";

interface LanguageChartProps {
  data: {
    name: string;
    count: number;
    percentage: number;
  }[];
}

export default function LanguageChart({ data }: LanguageChartProps) {
  const languageColors: Record<string, string> = {
    TypeScript: "#3178c6",
    JavaScript: "#f7df1e",
    CSS: "#264de4",
    HTML: "#e34c26",
    Python: "#3572A5",
    Java: "#b07219",
  };

  const getColor = (name: string) => languageColors[name] ?? "#8b5cf6";

  const AnimatedLabel = ({ x, y, width, value }: any) => {
    return (
      <motion.text
        x={x + width / 2}
        y={y - 8}
        textAnchor="middle"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="fill-white text-[.6rem] font-medium"
      >
        <AnimatedCounter value={value} />
      </motion.text>
    );
  };

  const AnimatedCounter = ({ value }: { value: number }) => {
    return (
      <motion.tspan
        transition={{ duration: 1, ease: "easeOut" }}
      >
        {value}%
      </motion.tspan>
    );
  };

  return (
    <div className="max-w-4xl mx-6 p-8 bg-zinc-900 rounded-2xl border border-zinc-800 shadow-xl">
      <h3 className="text-xl font-semibold text-white mb-6">
        Language Distribution
      </h3>

      <div className="w-full h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis dataKey="name" stroke="#aaa" />
            <YAxis domain={[0, 100]} stroke="#aaa" />

            <Tooltip
              formatter={(_, __, item) => {
                const payload = item.payload;
                return [
                  `${payload.percentage}% (${payload.count} repos)`,
                  "Usage",
                ];
              }}
            />

            <Bar
              dataKey="percentage"
              radius={[8, 8, 0, 0]}
              isAnimationActive
              animationDuration={900}
              animationEasing="ease-out"
              label={<AnimatedLabel />}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={getColor(entry.name)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
