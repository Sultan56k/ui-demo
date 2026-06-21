import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Search, UserPlus, Mail } from "lucide-react";
import Card from "../components/ui/Card";
import { customers } from "../data/pageData";

const statusStyle = {
  Active: "bg-accent-green/15 text-accent-green",
  Trial: "bg-accent-amber/15 text-accent-amber",
  Churned: "bg-accent-pink/15 text-accent-pink",
};

const filters = ["All", "Active", "Trial", "Churned"];

export default function Customers() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");

  const filtered = useMemo(
    () =>
      customers.filter((c) => {
        const matchesQuery =
          c.name.toLowerCase().includes(query.toLowerCase()) ||
          c.email.toLowerCase().includes(query.toLowerCase());
        const matchesFilter = filter === "All" || c.status === filter;
        return matchesQuery && matchesFilter;
      }),
    [query, filter]
  );

  const stats = [
    { label: "Total Customers", value: customers.length, accent: "#7c5cff" },
    { label: "Active", value: customers.filter((c) => c.status === "Active").length, accent: "#34d399" },
    { label: "On Trial", value: customers.filter((c) => c.status === "Trial").length, accent: "#fbbf24" },
    { label: "Churned", value: customers.filter((c) => c.status === "Churned").length, accent: "#f472b6" },
  ];

  return (
    <>
      <section className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {stats.map((s, i) => (
          <Card key={s.label} delay={i * 0.06} hover className="relative overflow-hidden">
            <div className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full opacity-30 blur-2xl" style={{ background: s.accent }} />
            <p className="relative text-sm text-white/50">{s.label}</p>
            <p className="relative mt-1 text-2xl font-bold text-white">{s.value}</p>
          </Card>
        ))}
      </section>

      <section className="mt-5">
        <Card delay={0.2}>
          {/* toolbar */}
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 rounded-xl bg-white/[0.04] px-3 py-2 sm:w-72">
              <Search className="h-4 w-4 text-white/40" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search customers..."
                className="w-full bg-transparent text-sm text-white placeholder-white/40 outline-none"
              />
            </div>

            <div className="flex items-center gap-2">
              <div className="flex rounded-xl bg-white/[0.04] p-1">
                {filters.map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`relative rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                      filter === f ? "text-white" : "text-white/40 hover:text-white/70"
                    }`}
                  >
                    {filter === f && (
                      <motion.span
                        layoutId="cust-filter"
                        className="absolute inset-0 rounded-lg bg-gradient-to-r from-accent-violet to-accent-blue"
                      />
                    )}
                    <span className="relative">{f}</span>
                  </button>
                ))}
              </div>
              <button className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-accent-violet to-accent-blue px-3 py-2 text-xs font-semibold text-white shadow-glow transition hover:opacity-90">
                <UserPlus className="h-4 w-4" /> Add
              </button>
            </div>
          </div>

          {/* table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm">
              <thead>
                <tr className="text-left text-[11px] uppercase tracking-wider text-white/30">
                  <th className="pb-3 font-semibold">Customer</th>
                  <th className="pb-3 font-semibold">Plan</th>
                  <th className="pb-3 font-semibold">Total Spend</th>
                  <th className="pb-3 font-semibold">Status</th>
                  <th className="pb-3 font-semibold">Joined</th>
                  <th className="pb-3 font-semibold"></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((c, i) => (
                  <motion.tr
                    key={c.email}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.04 }}
                    className="group border-t border-white/[0.06] transition-colors hover:bg-white/[0.03]"
                  >
                    <td className="py-3">
                      <div className="flex items-center gap-2.5">
                        <div className="grid h-9 w-9 place-items-center rounded-lg text-xs font-bold" style={{ background: `${c.color}30`, color: c.color }}>
                          {c.avatar}
                        </div>
                        <div>
                          <p className="font-medium text-white">{c.name}</p>
                          <p className="text-[11px] text-white/40">{c.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 text-white/70">{c.plan}</td>
                    <td className="py-3 font-semibold text-white">{c.spend}</td>
                    <td className="py-3">
                      <span className={`rounded-md px-2 py-1 text-[11px] font-semibold ${statusStyle[c.status]}`}>
                        {c.status}
                      </span>
                    </td>
                    <td className="py-3 text-white/50">{c.joined}</td>
                    <td className="py-3 text-right">
                      <button className="text-white/30 opacity-0 transition hover:text-accent-cyan group-hover:opacity-100">
                        <Mail className="h-4 w-4" />
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <p className="py-10 text-center text-sm text-white/40">No customers match your search.</p>
            )}
          </div>
        </Card>
      </section>
    </>
  );
}
