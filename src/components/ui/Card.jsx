import { motion } from "framer-motion";

export default function Card({ children, className = "", delay = 0, hover = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.45, ease: "easeOut" }}
      whileHover={hover ? { y: -4 } : undefined}
      className={`rounded-2xl glass ${hover ? "glass-hover" : ""} p-5 shadow-card sm:p-6 ${className}`}
    >
      {children}
    </motion.div>
  );
}

export function SectionTitle({ title, subtitle, action }) {
  return (
    <div className="mb-4 flex items-center justify-between gap-3">
      <div>
        <h3 className="text-base font-semibold text-white">{title}</h3>
        {subtitle && <p className="text-xs text-white/40">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}
