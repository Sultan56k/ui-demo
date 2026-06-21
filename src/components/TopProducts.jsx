import { motion } from "framer-motion";
import { topProducts } from "../data/mockData";

const barColors = ["#7c5cff", "#22d3ee", "#f472b6", "#34d399"];

export default function TopProducts() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.55, duration: 0.5 }}
      className="rounded-2xl glass p-5 shadow-card sm:p-6"
    >
      <h3 className="text-base font-semibold text-white">Top Products</h3>
      <p className="text-xs text-white/40">Best performers this month</p>

      <div className="mt-5 space-y-5">
        {topProducts.map((p, i) => (
          <div key={p.name}>
            <div className="mb-1.5 flex items-center justify-between text-sm">
              <span className="font-medium text-white">{p.name}</span>
              <span className="text-white/50">
                {p.sales} sales ·{" "}
                <span className="font-semibold text-white">{p.revenue}</span>
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-white/[0.06]">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${p.pct}%` }}
                transition={{ delay: 0.7 + i * 0.1, duration: 0.8, ease: "easeOut" }}
                className="h-full rounded-full"
                style={{
                  background: `linear-gradient(90deg, ${barColors[i]}, ${barColors[i]}aa)`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
