import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <motion.h1
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-gradient-to-r from-accent-violet to-accent-cyan bg-clip-text text-8xl font-extrabold text-transparent"
      >
        404
      </motion.h1>
      <p className="mt-2 text-lg font-semibold text-white">Page not found</p>
      <p className="mt-1 max-w-sm text-sm text-white/40">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link
        to="/"
        className="mt-6 flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent-violet to-accent-blue px-5 py-2.5 text-sm font-semibold text-white shadow-glow transition hover:opacity-90"
      >
        <Home className="h-4 w-4" /> Back to Dashboard
      </Link>
    </div>
  );
}
