import { useState } from "react";
import { motion } from "framer-motion";
import { User, Bell, Shield, CreditCard, Check } from "lucide-react";
import Card from "../components/ui/Card";

const tabs = [
  { id: "profile", label: "Profile", icon: User },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Shield },
  { id: "billing", label: "Billing", icon: CreditCard },
];

function Toggle({ on, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`relative h-6 w-11 rounded-full transition-colors ${on ? "bg-accent-violet" : "bg-white/15"}`}
    >
      <motion.span
        layout
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow ${on ? "right-0.5" : "left-0.5"}`}
      />
    </button>
  );
}

function Field({ label, defaultValue, type = "text" }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-white/50">{label}</span>
      <input
        type={type}
        defaultValue={defaultValue}
        className="w-full rounded-xl border border-white/[0.08] bg-white/[0.04] px-3.5 py-2.5 text-sm text-white outline-none transition focus:border-accent-violet/50 focus:bg-white/[0.06]"
      />
    </label>
  );
}

export default function Settings() {
  const [tab, setTab] = useState("profile");
  const [toggles, setToggles] = useState({
    email: true,
    push: false,
    weekly: true,
    twofa: true,
    sessions: false,
  });
  const flip = (k) => setToggles((t) => ({ ...t, [k]: !t[k] }));

  return (
    <section className="grid grid-cols-1 gap-4 lg:grid-cols-[220px_1fr]">
      {/* tab rail */}
      <Card delay={0.1} className="h-fit">
        <div className="space-y-1">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`relative flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                tab === t.id ? "text-white" : "text-white/50 hover:text-white"
              }`}
            >
              {tab === t.id && (
                <motion.span layoutId="settings-tab" className="absolute inset-0 rounded-xl bg-white/[0.08]" />
              )}
              <t.icon className={`relative h-[18px] w-[18px] ${tab === t.id ? "text-accent-violet" : ""}`} />
              <span className="relative">{t.label}</span>
            </button>
          ))}
        </div>
      </Card>

      {/* panel */}
      <Card delay={0.2}>
        {tab === "profile" && (
          <div>
            <h3 className="text-base font-semibold text-white">Profile</h3>
            <p className="mb-5 text-xs text-white/40">Update your personal information.</p>

            <div className="mb-6 flex items-center gap-4">
              <div className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-accent-pink to-accent-violet text-xl font-bold text-white">
                SR
              </div>
              <div>
                <button className="rounded-lg bg-white/[0.08] px-3 py-1.5 text-xs font-medium text-white transition hover:bg-white/[0.12]">
                  Change avatar
                </button>
                <p className="mt-1.5 text-[11px] text-white/40">JPG or PNG, max 2MB</p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Full name" defaultValue="Salman Rajpoot" />
              <Field label="Email" type="email" defaultValue="super3power1@gmail.com" />
              <Field label="Role" defaultValue="Product Designer" />
              <Field label="Location" defaultValue="Lahore, Pakistan" />
            </div>
          </div>
        )}

        {tab === "notifications" && (
          <div>
            <h3 className="text-base font-semibold text-white">Notifications</h3>
            <p className="mb-5 text-xs text-white/40">Choose how you want to be notified.</p>
            {[
              { k: "email", title: "Email notifications", desc: "Get emails about your account activity." },
              { k: "push", title: "Push notifications", desc: "Receive push alerts on your devices." },
              { k: "weekly", title: "Weekly digest", desc: "A summary of your stats every Monday." },
            ].map((row) => (
              <div key={row.k} className="flex items-center justify-between border-b border-white/[0.06] py-4 last:border-0">
                <div>
                  <p className="text-sm font-medium text-white">{row.title}</p>
                  <p className="text-xs text-white/40">{row.desc}</p>
                </div>
                <Toggle on={toggles[row.k]} onClick={() => flip(row.k)} />
              </div>
            ))}
          </div>
        )}

        {tab === "security" && (
          <div>
            <h3 className="text-base font-semibold text-white">Security</h3>
            <p className="mb-5 text-xs text-white/40">Keep your account safe.</p>
            {[
              { k: "twofa", title: "Two-factor authentication", desc: "Add an extra layer of security." },
              { k: "sessions", title: "Active session alerts", desc: "Notify me of new sign-ins." },
            ].map((row) => (
              <div key={row.k} className="flex items-center justify-between border-b border-white/[0.06] py-4">
                <div>
                  <p className="text-sm font-medium text-white">{row.title}</p>
                  <p className="text-xs text-white/40">{row.desc}</p>
                </div>
                <Toggle on={toggles[row.k]} onClick={() => flip(row.k)} />
              </div>
            ))}
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="New password" type="password" defaultValue="" />
              <Field label="Confirm password" type="password" defaultValue="" />
            </div>
          </div>
        )}

        {tab === "billing" && (
          <div>
            <h3 className="text-base font-semibold text-white">Billing</h3>
            <p className="mb-5 text-xs text-white/40">Manage your subscription.</p>
            <div className="rounded-2xl border border-accent-violet/30 bg-gradient-to-br from-accent-violet/15 to-transparent p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-lg font-bold text-white">Pro Plan</p>
                  <p className="text-xs text-white/50">$49 / month · renews Jul 21, 2026</p>
                </div>
                <span className="rounded-lg bg-accent-green/15 px-2.5 py-1 text-xs font-semibold text-accent-green">
                  Active
                </span>
              </div>
              <ul className="mt-4 space-y-2 text-sm text-white/70">
                {["Unlimited dashboards", "Advanced analytics", "Priority support"].map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-accent-green" /> {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        <div className="mt-6 flex justify-end gap-2 border-t border-white/[0.06] pt-5">
          <button className="rounded-xl px-4 py-2 text-sm font-medium text-white/60 transition hover:text-white">
            Cancel
          </button>
          <button className="rounded-xl bg-gradient-to-r from-accent-violet to-accent-blue px-4 py-2 text-sm font-semibold text-white shadow-glow transition hover:opacity-90">
            Save changes
          </button>
        </div>
      </Card>
    </section>
  );
}
