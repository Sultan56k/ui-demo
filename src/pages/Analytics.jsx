import { motion } from "framer-motion";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";
import { ArrowUpRight, ArrowDownRight, Download } from "lucide-react";
import Card, { SectionTitle } from "../components/ui/Card";
import { weeklyEngagement, deviceSplit, analyticsKpis } from "../data/pageData";
import { revenueData } from "../data/mockData";

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-white/10 bg-ink-700/95 px-3 py-2 shadow-card backdrop-blur-xl">
      <p className="mb-1 text-xs font-semibold text-white">{label}</p>
      {payload.map((p) => (
        <p key={p.dataKey} className="text-xs text-white/70">
          <span
            className="mr-1.5 inline-block h-2 w-2 rounded-full align-middle"
            style={{ background: p.color || p.fill }}
          />
          {p.name}:{" "}
          <span className="font-semibold text-white">
            {p.value.toLocaleString()}
          </span>
        </p>
      ))}
    </div>
  );
}

export default function Analytics() {
  return (
    <>
      {/* KPIs */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {analyticsKpis.map((k, i) => (
          <Card key={k.label} delay={i * 0.06} hover className="relative overflow-hidden">
            <div
              className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-40 blur-2xl"
              style={{ background: k.accent }}
            />
            <div className="relative flex items-start justify-between">
              <div>
                <p className="text-sm text-white/50">{k.label}</p>
                <p className="mt-1.5 text-2xl font-bold text-white">{k.value}</p>
              </div>
              <span
                className={`flex items-center gap-0.5 rounded-lg px-2 py-1 text-xs font-semibold ${
                  k.up ? "bg-accent-green/15 text-accent-green" : "bg-accent-pink/15 text-accent-pink"
                }`}
              >
                {k.up ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowDownRight className="h-3.5 w-3.5" />}
                {Math.abs(k.delta)}%
              </span>
            </div>
          </Card>
        ))}
      </section>

      {/* Engagement bar chart + device donut */}
      <section className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2" delay={0.2}>
          <SectionTitle
            title="Weekly Engagement"
            subtitle="Sessions and signups over the last 7 days"
            action={
              <button className="flex items-center gap-1.5 rounded-lg bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-white/70 transition hover:bg-white/[0.1] hover:text-white">
                <Download className="h-3.5 w-3.5" /> Export
              </button>
            }
          />
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyEngagement} margin={{ top: 10, right: 6, left: -12, bottom: 0 }}>
                <defs>
                  <linearGradient id="barA" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#7c5cff" />
                    <stop offset="100%" stopColor="#7c5cff" stopOpacity={0.4} />
                  </linearGradient>
                  <linearGradient id="barB" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#22d3ee" />
                    <stop offset="100%" stopColor="#22d3ee" stopOpacity={0.4} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="day" stroke="rgba(255,255,255,0.3)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="rgba(255,255,255,0.3)" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip content={<ChartTooltip />} cursor={{ fill: "rgba(255,255,255,0.04)" }} />
                <Bar dataKey="sessions" name="Sessions" fill="url(#barA)" radius={[6, 6, 0, 0]} maxBarSize={26} />
                <Bar dataKey="signups" name="Signups" fill="url(#barB)" radius={[6, 6, 0, 0]} maxBarSize={26} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card delay={0.3}>
          <SectionTitle title="Device Breakdown" subtitle="Sessions by device type" />
          <div className="relative mx-auto h-[180px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={deviceSplit} dataKey="value" innerRadius={58} outerRadius={82} paddingAngle={3} stroke="none">
                  {deviceSplit.map((d) => (
                    <Cell key={d.name} fill={d.color} />
                  ))}
                </Pie>
                <Tooltip content={<ChartTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <p className="text-2xl font-bold text-white">100%</p>
              <p className="text-[11px] text-white/40">sessions</p>
            </div>
          </div>
          <div className="mt-4 space-y-2.5">
            {deviceSplit.map((d, i) => (
              <motion.div
                key={d.name}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.08 }}
                className="flex items-center gap-2.5 text-sm"
              >
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: d.color }} />
                <span className="flex-1 text-white/60">{d.name}</span>
                <span className="font-semibold text-white">{d.value}%</span>
              </motion.div>
            ))}
          </div>
        </Card>
      </section>

      {/* Growth line chart */}
      <section className="mt-5">
        <Card delay={0.4}>
          <SectionTitle title="User Growth" subtitle="Cumulative active users over the year" />
          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueData} margin={{ top: 10, right: 6, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="month" stroke="rgba(255,255,255,0.3)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="rgba(255,255,255,0.3)" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip content={<ChartTooltip />} cursor={{ stroke: "rgba(255,255,255,0.15)" }} />
                <Line type="monotone" dataKey="users" name="Users" stroke="#34d399" strokeWidth={2.5} dot={{ r: 3, fill: "#34d399" }} activeDot={{ r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </section>
    </>
  );
}
