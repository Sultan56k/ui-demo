import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, MessageCircle, Mail, BookOpen, Send } from "lucide-react";
import Card, { SectionTitle } from "../components/ui/Card";
import { faqs } from "../data/pageData";

const channels = [
  { icon: MessageCircle, title: "Live Chat", desc: "Avg. reply in 2 min", accent: "#7c5cff" },
  { icon: Mail, title: "Email Us", desc: "support@nova.app", accent: "#22d3ee" },
  { icon: BookOpen, title: "Docs", desc: "Guides & API reference", accent: "#34d399" },
];

export default function Support() {
  const [open, setOpen] = useState(0);

  return (
    <>
      {/* channels */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {channels.map((c, i) => (
          <Card key={c.title} delay={i * 0.08} hover className="relative overflow-hidden">
            <div className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full opacity-30 blur-2xl" style={{ background: c.accent }} />
            <div className="relative grid h-11 w-11 place-items-center rounded-xl" style={{ background: `${c.accent}25`, color: c.accent }}>
              <c.icon className="h-5 w-5" />
            </div>
            <p className="relative mt-3 text-sm font-semibold text-white">{c.title}</p>
            <p className="relative text-xs text-white/40">{c.desc}</p>
          </Card>
        ))}
      </section>

      <section className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* FAQ accordion */}
        <Card delay={0.2}>
          <SectionTitle title="Frequently asked" subtitle="Quick answers to common questions" />
          <div className="space-y-2">
            {faqs.map((f, i) => (
              <div key={f.q} className="overflow-hidden rounded-xl border border-white/[0.06] bg-white/[0.02]">
                <button
                  onClick={() => setOpen(open === i ? -1 : i)}
                  className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm font-medium text-white"
                >
                  {f.q}
                  <ChevronDown className={`h-4 w-4 shrink-0 text-white/40 transition-transform ${open === i ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <p className="px-4 pb-3 text-sm text-white/55">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </Card>

        {/* contact form */}
        <Card delay={0.3}>
          <SectionTitle title="Send a message" subtitle="Our team usually replies within an hour" />
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-xs font-medium text-white/50">Name</span>
                <input
                  defaultValue="Salman Rajpoot"
                  className="w-full rounded-xl border border-white/[0.08] bg-white/[0.04] px-3.5 py-2.5 text-sm text-white outline-none transition focus:border-accent-violet/50"
                />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs font-medium text-white/50">Email</span>
                <input
                  defaultValue="super3power1@gmail.com"
                  className="w-full rounded-xl border border-white/[0.08] bg-white/[0.04] px-3.5 py-2.5 text-sm text-white outline-none transition focus:border-accent-violet/50"
                />
              </label>
            </div>
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium text-white/50">Subject</span>
              <input
                placeholder="How can we help?"
                className="w-full rounded-xl border border-white/[0.08] bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder-white/30 outline-none transition focus:border-accent-violet/50"
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium text-white/50">Message</span>
              <textarea
                rows={4}
                placeholder="Describe your issue..."
                className="w-full resize-none rounded-xl border border-white/[0.08] bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder-white/30 outline-none transition focus:border-accent-violet/50"
              />
            </label>
            <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent-violet to-accent-blue py-2.5 text-sm font-semibold text-white shadow-glow transition hover:opacity-90">
              <Send className="h-4 w-4" /> Send message
            </button>
          </form>
        </Card>
      </section>
    </>
  );
}
