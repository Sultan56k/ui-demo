import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { Sparkles, X } from "lucide-react";
import { primaryNav, secondaryNav } from "../data/navConfig";

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {/* mobile overlay */}
      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={`fixed lg:sticky top-0 z-40 h-screen w-[260px] shrink-0 glass border-r border-white/[0.07]
          flex flex-col px-4 py-6 transition-transform duration-300
          ${open ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}
      >
        {/* brand */}
        <div className="flex items-center justify-between px-2 mb-8">
          <div className="flex items-center gap-2.5">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-accent-violet to-accent-cyan shadow-glow">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="text-[15px] font-bold leading-none text-white">Nova</p>
              <p className="text-[11px] text-white/40">Analytics</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="lg:hidden text-white/50 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* primary nav */}
        <nav className="flex-1 space-y-1">
          <p className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-white/30">
            Menu
          </p>
          {primaryNav.map((item) => (
            <NavItem key={item.label} {...item} onClick={onClose} />
          ))}

          <p className="px-3 mt-6 mb-2 text-[11px] font-semibold uppercase tracking-wider text-white/30">
            General
          </p>
          {secondaryNav.map((item) => (
            <NavItem key={item.label} {...item} onClick={onClose} />
          ))}
        </nav>

        {/* upgrade card */}
        <div className="relative mt-4 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-accent-violet/20 to-accent-cyan/10 p-4">
          <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-accent-violet/30 blur-2xl" />
          <p className="relative text-sm font-semibold text-white">Go Pro</p>
          <p className="relative mt-1 text-xs text-white/60">
            Unlock advanced reports & AI insights.
          </p>
          <button className="relative mt-3 w-full rounded-lg bg-white py-2 text-xs font-semibold text-ink-900 transition hover:bg-white/90">
            Upgrade now
          </button>
        </div>
      </aside>
    </>
  );
}

function NavItem({ icon: Icon, label, to, badge, onClick }) {
  return (
    <NavLink to={to} end={to === "/"} onClick={onClick}>
      {({ isActive }) => (
        <motion.div
          whileHover={{ x: 3 }}
          whileTap={{ scale: 0.98 }}
          className={`group relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors
            ${
              isActive
                ? "bg-white/[0.08] text-white"
                : "text-white/55 hover:bg-white/[0.04] hover:text-white"
            }`}
        >
          {isActive && (
            <motion.span
              layoutId="active-pill"
              className="absolute -left-4 h-6 w-1 rounded-r-full bg-gradient-to-b from-accent-violet to-accent-cyan"
            />
          )}
          <Icon
            className={`h-[18px] w-[18px] ${isActive ? "text-accent-violet" : "group-hover:text-white"}`}
          />
          <span className="flex-1 text-left">{label}</span>
          {badge && (
            <span className="rounded-full bg-accent-violet/20 px-2 py-0.5 text-[10px] font-bold text-accent-violet">
              {badge}
            </span>
          )}
        </motion.div>
      )}
    </NavLink>
  );
}
