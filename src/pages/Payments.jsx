import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDownRight, CreditCard, Plus, Wallet } from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import Card, { SectionTitle } from "../components/ui/Card";
import { transactions } from "../data/pageData";
import { revenueData } from "../data/mockData";

const statusStyle = {
  Completed: "bg-accent-green/15 text-accent-green",
  Processing: "bg-accent-amber/15 text-accent-amber",
};

export default function Payments() {
  return (
    <>
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* balance / virtual card */}
        <Card delay={0.1} className="relative overflow-hidden lg:col-span-1">
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent-violet/30 blur-3xl" />
          <div className="relative">
            <div className="flex items-center justify-between">
              <p className="text-sm text-white/50">Available Balance</p>
              <Wallet className="h-5 w-5 text-accent-violet" />
            </div>
            <p className="mt-2 text-3xl font-bold text-white">$48,920.50</p>
            <p className="mt-1 flex items-center gap-1 text-xs text-accent-green">
              <ArrowUpRight className="h-3.5 w-3.5" /> +$8,420 ready for payout
            </p>

            {/* mini virtual card */}
            <div className="mt-5 rounded-2xl bg-gradient-to-br from-accent-violet to-accent-blue p-4 shadow-glow">
              <div className="flex items-center justify-between">
                <CreditCard className="h-6 w-6 text-white/90" />
                <span className="text-xs font-semibold text-white/80">VISA</span>
              </div>
              <p className="mt-5 font-mono text-sm tracking-widest text-white/90">
                •••• •••• •••• 4821
              </p>
              <div className="mt-2 flex items-center justify-between text-[11px] text-white/70">
                <span>Salman Rajpoot</span>
                <span>09 / 28</span>
              </div>
            </div>

            <button className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-xl bg-white py-2.5 text-sm font-semibold text-ink-900 transition hover:bg-white/90">
              Withdraw funds
            </button>
          </div>
        </Card>

        {/* cashflow chart */}
        <Card delay={0.2} className="lg:col-span-2">
          <SectionTitle
            title="Cash Flow"
            subtitle="Net inflow over the past year"
            action={
              <button className="flex items-center gap-1.5 rounded-lg bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-white/70 transition hover:bg-white/[0.1] hover:text-white">
                <Plus className="h-3.5 w-3.5" /> Add method
              </button>
            }
          />
          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData} margin={{ top: 10, right: 6, left: -12, bottom: 0 }}>
                <defs>
                  <linearGradient id="flowGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#34d399" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="#34d399" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="month" stroke="rgba(255,255,255,0.3)" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip
                  cursor={{ stroke: "rgba(255,255,255,0.15)" }}
                  contentStyle={{
                    background: "rgba(20,20,31,0.95)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: 12,
                    fontSize: 12,
                  }}
                  formatter={(v) => [`$${v.toLocaleString()}`, "Revenue"]}
                />
                <Area type="monotone" dataKey="revenue" stroke="#34d399" strokeWidth={2.5} fill="url(#flowGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </section>

      {/* transactions */}
      <section className="mt-5">
        <Card delay={0.3}>
          <SectionTitle title="Transactions" subtitle="Recent payouts and charges" />
          <div className="overflow-x-auto">
            <table className="w-full min-w-[620px] text-sm">
              <thead>
                <tr className="text-left text-[11px] uppercase tracking-wider text-white/30">
                  <th className="pb-3 font-semibold">Transaction</th>
                  <th className="pb-3 font-semibold">Method</th>
                  <th className="pb-3 font-semibold">Amount</th>
                  <th className="pb-3 font-semibold">Status</th>
                  <th className="pb-3 font-semibold">Date</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((t, i) => (
                  <motion.tr
                    key={t.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.35 + i * 0.05 }}
                    className="border-t border-white/[0.06] transition-colors hover:bg-white/[0.03]"
                  >
                    <td className="py-3">
                      <div className="flex items-center gap-2.5">
                        <div className={`grid h-8 w-8 place-items-center rounded-lg ${t.positive ? "bg-accent-green/15" : "bg-accent-pink/15"}`}>
                          {t.positive ? (
                            <ArrowDownRight className="h-4 w-4 text-accent-green" />
                          ) : (
                            <ArrowUpRight className="h-4 w-4 text-accent-pink" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-white">{t.type}</p>
                          <p className="font-mono text-[10px] text-white/40">{t.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 text-white/60">{t.method}</td>
                    <td className={`py-3 font-semibold ${t.positive ? "text-accent-green" : "text-white"}`}>{t.amount}</td>
                    <td className="py-3">
                      <span className={`rounded-md px-2 py-1 text-[11px] font-semibold ${statusStyle[t.status]}`}>
                        {t.status}
                      </span>
                    </td>
                    <td className="py-3 text-white/50">{t.date}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </section>
    </>
  );
}
