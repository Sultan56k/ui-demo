import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, Bell, Menu, ChevronDown, Sun } from "lucide-react";
import { pageMeta } from "../data/navConfig";

export default function Topbar({ onMenu }) {
  const { pathname } = useLocation();
  const meta = pageMeta[pathname] || { title: "Nova", subtitle: "" };

  return (
    <header className="sticky top-0 z-20 -mx-4 mb-2 px-4 py-3 backdrop-blur-xl sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenu}
          className="grid h-10 w-10 place-items-center rounded-xl glass glass-hover lg:hidden"
        >
          <Menu className="h-5 w-5 text-white/70" />
        </button>

        <div className="min-w-0">
          <h1 className="truncate text-lg font-bold text-white sm:text-xl">
            {meta.title}
          </h1>
          {meta.subtitle && (
            <p className="hidden truncate text-xs text-white/40 sm:block">
              {meta.subtitle}
            </p>
          )}
        </div>

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          {/* search */}
          <div className="hidden items-center gap-2 rounded-xl glass px-3 py-2 md:flex">
            <Search className="h-4 w-4 text-white/40" />
            <input
              placeholder="Search anything..."
              className="w-40 bg-transparent text-sm text-white placeholder-white/40 outline-none"
            />
            <kbd className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-white/50">
              ⌘K
            </kbd>
          </div>

          <IconBtn>
            <Sun className="h-[18px] w-[18px]" />
          </IconBtn>

          <IconBtn>
            <Bell className="h-[18px] w-[18px]" />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-accent-pink ring-2 ring-ink-900" />
          </IconBtn>

          {/* profile */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center gap-2 rounded-xl glass glass-hover py-1.5 pl-1.5 pr-2.5"
          >
            <div className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-accent-pink to-accent-violet text-xs font-bold text-white">
              SR
            </div>
            <div className="hidden text-left sm:block">
              <p className="text-xs font-semibold leading-none text-white">
                Salman R.
              </p>
              <p className="text-[10px] text-white/40">Admin</p>
            </div>
            <ChevronDown className="hidden h-4 w-4 text-white/40 sm:block" />
          </motion.button>
        </div>
      </div>
    </header>
  );
}

function IconBtn({ children }) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="relative grid h-10 w-10 place-items-center rounded-xl glass glass-hover text-white/70 hover:text-white"
    >
      {children}
    </motion.button>
  );
}
