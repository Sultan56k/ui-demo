import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Search, Download, Filter } from "lucide-react";
import Card from "../components/ui/Card";
import { allOrders } from "../data/pageData";

const statusStyle = {
  Paid: "bg-accent-green/15 text-accent-green",
  Pending: "bg-accent-amber/15 text-accent-amber",
  Failed: "bg-accent-pink/15 text-accent-pink",
  Refunded: "bg-white/10 text-white/60",
};

const tabs = ["All", "Paid", "Pending", "Failed", "Refunded"];

export default function Orders() {
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState("All");

  const filtered = useMemo(
    () =>
      allOrders.filter((o) => {
        const matchesQuery =
          o.customer.toLowerCase().includes(query.toLowerCase()) ||
          o.id.toLowerCase().includes(query.toLowerCase()) ||
          o.product.toLowerCase().includes(query.toLowerCase());
        const matchesTab = tab === "All" || o.status === tab;
        return matchesQuery && matchesTab;
      }),
    [query, tab]
  );

  return (
    <section>
      <Card delay={0.1}>
        {/* tabs */}
        <div className="mb-4 flex flex-wrap items-center gap-2 overflow-x-auto">
          {tabs.map((t) => {
            const count = t === "All" ? allOrders.length : allOrders.filter((o) => o.status === t).length;
            return (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`relative whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  tab === t ? "text-white" : "text-white/40 hover:text-white/70"
                }`}
              >
                {tab === t && (
                  <motion.span layoutId="order-tab" className="absolute inset-0 rounded-lg bg-white/[0.08]" />
                )}
                <span className="relative">
                  {t} <span className="text-white/30">{count}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* toolbar */}
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 rounded-xl bg-white/[0.04] px-3 py-2 sm:w-72">
            <Search className="h-4 w-4 text-white/40" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search orders..."
              className="w-full bg-transparent text-sm text-white placeholder-white/40 outline-none"
            />
          </div>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-1.5 rounded-xl bg-white/[0.06] px-3 py-2 text-xs font-medium text-white/70 transition hover:bg-white/[0.1] hover:text-white">
              <Filter className="h-3.5 w-3.5" /> Filter
            </button>
            <button className="flex items-center gap-1.5 rounded-xl bg-white/[0.06] px-3 py-2 text-xs font-medium text-white/70 transition hover:bg-white/[0.1] hover:text-white">
              <Download className="h-3.5 w-3.5" /> Export
            </button>
          </div>
        </div>

        {/* table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-sm">
            <thead>
              <tr className="text-left text-[11px] uppercase tracking-wider text-white/30">
                <th className="pb-3 font-semibold">Order ID</th>
                <th className="pb-3 font-semibold">Customer</th>
                <th className="pb-3 font-semibold">Product</th>
                <th className="pb-3 font-semibold">Amount</th>
                <th className="pb-3 font-semibold">Status</th>
                <th className="pb-3 font-semibold">Date</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((o, i) => (
                <motion.tr
                  key={o.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.04 }}
                  className="border-t border-white/[0.06] transition-colors hover:bg-white/[0.03]"
                >
                  <td className="py-3 font-mono text-xs text-accent-cyan">{o.id}</td>
                  <td className="py-3">
                    <div className="flex items-center gap-2.5">
                      <div className="grid h-8 w-8 place-items-center rounded-lg text-[11px] font-bold" style={{ background: `${o.color}30`, color: o.color }}>
                        {o.avatar}
                      </div>
                      <span className="font-medium text-white">{o.customer}</span>
                    </div>
                  </td>
                  <td className="py-3 text-white/60">{o.product}</td>
                  <td className="py-3 font-semibold text-white">{o.amount}</td>
                  <td className="py-3">
                    <span className={`rounded-md px-2 py-1 text-[11px] font-semibold ${statusStyle[o.status]}`}>
                      {o.status}
                    </span>
                  </td>
                  <td className="py-3 text-white/50">{o.date}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <p className="py-10 text-center text-sm text-white/40">No orders found.</p>
          )}
        </div>
      </Card>
    </section>
  );
}
