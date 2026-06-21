import { motion } from "framer-motion";
import { ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { trafficSources } from "../data/mockData";

export default function TrafficDonut() {
  const total = trafficSources.reduce((s, d) => s + d.value, 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.5 }}
      className="rounded-2xl glass p-5 shadow-card sm:p-6"
    >
      <h3 className="text-base font-semibold text-white">Traffic Sources</h3>
      <p className="text-xs text-white/40">Where your visitors come from</p>

      <div className="relative mx-auto mt-2 h-[180px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={trafficSources}
              dataKey="value"
              innerRadius={58}
              outerRadius={82}
              paddingAngle={3}
              stroke="none"
            >
              {trafficSources.map((d) => (
                <Cell key={d.name} fill={d.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <p className="text-2xl font-bold text-white">{total}%</p>
          <p className="text-[11px] text-white/40">total</p>
        </div>
      </div>

      <div className="mt-4 space-y-2.5">
        {trafficSources.map((d, i) => (
          <motion.div
            key={d.name}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 + i * 0.08 }}
            className="flex items-center gap-2.5 text-sm"
          >
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ background: d.color }}
            />
            <span className="flex-1 text-white/60">{d.name}</span>
            <span className="font-semibold text-white">{d.value}%</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
