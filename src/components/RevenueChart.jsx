import { useState } from "react";
import { motion } from "framer-motion";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { revenueData } from "../data/mockData";

const ranges = ["7D", "1M", "6M", "1Y"];

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-white/10 bg-ink-700/95 px-3 py-2 shadow-card backdrop-blur-xl">
      <p className="mb-1 text-xs font-semibold text-white">{label}</p>
      {payload.map((p) => (
        <p key={p.dataKey} className="text-xs text-white/70">
          <span
            className="mr-1.5 inline-block h-2 w-2 rounded-full align-middle"
            style={{ background: p.color }}
          />
          {p.dataKey === "revenue" ? "Revenue" : "Target"}:{" "}
          <span className="font-semibold text-white">
            ${p.value.toLocaleString()}
          </span>
        </p>
      ))}
    </div>
  );
}

export default function RevenueChart() {
  const [range, setRange] = useState("1Y");

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.5 }}
      className="rounded-2xl glass p-5 shadow-card sm:p-6"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-white">Revenue Overview</h3>
          <p className="text-xs text-white/40">
            Monthly revenue vs. target performance
          </p>
        </div>
        <div className="flex rounded-xl bg-white/[0.04] p-1">
          {ranges.map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={`relative rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                range === r ? "text-white" : "text-white/40 hover:text-white/70"
              }`}
            >
              {range === r && (
                <motion.span
                  layoutId="range-pill"
                  className="absolute inset-0 rounded-lg bg-gradient-to-r from-accent-violet to-accent-blue"
                  transition={{ type: "spring", duration: 0.4 }}
                />
              )}
              <span className="relative">{r}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={revenueData} margin={{ top: 10, right: 6, left: -12, bottom: 0 }}>
            <defs>
              <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#7c5cff" stopOpacity={0.5} />
                <stop offset="100%" stopColor="#7c5cff" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="tgtGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#22d3ee" stopOpacity={0.2} />
                <stop offset="100%" stopColor="#22d3ee" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis
              dataKey="month"
              stroke="rgba(255,255,255,0.3)"
              fontSize={11}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="rgba(255,255,255,0.3)"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `$${v / 1000}k`}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: "rgba(255,255,255,0.15)" }} />
            <Area
              type="monotone"
              dataKey="target"
              stroke="#22d3ee"
              strokeWidth={2}
              strokeDasharray="5 5"
              fill="url(#tgtGrad)"
            />
            <Area
              type="monotone"
              dataKey="revenue"
              stroke="#7c5cff"
              strokeWidth={2.5}
              fill="url(#revGrad)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
