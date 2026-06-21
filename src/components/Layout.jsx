import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <div className="mesh-bg min-h-screen text-white">
      <div className="relative z-10 flex">
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        <main className="min-w-0 flex-1 px-4 pb-10 sm:px-6 lg:px-8">
          <Topbar onMenu={() => setSidebarOpen(true)} />

          {/* animated page transitions on route change */}
          <AnimatePresence mode="wait">
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>

          <footer className="mt-8 text-center text-xs text-white/30">
            Nova Analytics · Designed & built by Salman Rajpoot
          </footer>
        </main>
      </div>
    </div>
  );
}
