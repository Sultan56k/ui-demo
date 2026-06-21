import { motion } from "framer-motion";
import { MoreHorizontal } from "lucide-react";
import { recentOrders } from "../data/mockData";

const statusStyle = {
  Paid: "bg-accent-green/15 text-accent-green",
  Pending: "bg-accent-amber/15 text-accent-amber",
  Failed: "bg-accent-pink/15 text-accent-pink",
};

export default function RecentOrders() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.5 }}
      className="rounded-2xl glass p-5 shadow-card sm:p-6"
    >
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-base font-semibold text-white">Recent Orders</h3>
          <p className="text-xs text-white/40">Latest transactions</p>
        </div>
        <button className="rounded-lg bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-white/70 transition hover:bg-white/[0.1] hover:text-white">
          View all
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[520px] text-sm">
          <thead>
            <tr className="text-left text-[11px] uppercase tracking-wider text-white/30">
              <th className="pb-3 font-semibold">Customer</th>
              <th className="pb-3 font-semibold">Order</th>
              <th className="pb-3 font-semibold">Amount</th>
              <th className="pb-3 font-semibold">Status</th>
              <th className="pb-3 font-semibold"></th>
            </tr>
          </thead>
          <tbody>
            {recentOrders.map((o, i) => (
              <motion.tr
                key={o.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 + i * 0.06 }}
                className="group border-t border-white/[0.06] transition-colors hover:bg-white/[0.03]"
              >
                <td className="py-3">
                  <div className="flex items-center gap-2.5">
                    <div
                      className="grid h-9 w-9 place-items-center rounded-lg text-xs font-bold text-white"
                      style={{ background: `${o.color}30`, color: o.color }}
                    >
                      {o.avatar}
                    </div>
                    <div>
                      <p className="font-medium text-white">{o.customer}</p>
                      <p className="text-[11px] text-white/40">{o.email}</p>
                    </div>
                  </div>
                </td>
                <td className="py-3 text-white/60">{o.id}</td>
                <td className="py-3 font-semibold text-white">{o.amount}</td>
                <td className="py-3">
                  <span
                    className={`rounded-md px-2 py-1 text-[11px] font-semibold ${statusStyle[o.status]}`}
                  >
                    {o.status}
                  </span>
                </td>
                <td className="py-3 text-right">
                  <button className="text-white/30 opacity-0 transition hover:text-white group-hover:opacity-100">
                    <MoreHorizontal className="h-4 w-4" />
                  </button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
