import {
  LayoutDashboard,
  BarChart3,
  Users,
  ShoppingBag,
  Wallet,
  Settings,
  LifeBuoy,
} from "lucide-react";

// Single source of truth for sidebar links + routes.
export const primaryNav = [
  { icon: LayoutDashboard, label: "Dashboard", to: "/" },
  { icon: BarChart3, label: "Analytics", to: "/analytics" },
  { icon: Users, label: "Customers", to: "/customers" },
  { icon: ShoppingBag, label: "Orders", to: "/orders", badge: "12" },
  { icon: Wallet, label: "Payments", to: "/payments" },
];

export const secondaryNav = [
  { icon: Settings, label: "Settings", to: "/settings" },
  { icon: LifeBuoy, label: "Support", to: "/support" },
];

// Per-route header copy shown in the Topbar.
export const pageMeta = {
  "/": { title: "Welcome back, Salman 👋", subtitle: "Here's what's happening with your store today." },
  "/analytics": { title: "Analytics", subtitle: "Deep dive into traffic, engagement & growth." },
  "/customers": { title: "Customers", subtitle: "Manage and segment your customer base." },
  "/orders": { title: "Orders", subtitle: "Track, filter and fulfill recent orders." },
  "/payments": { title: "Payments", subtitle: "Balances, payouts and transaction history." },
  "/settings": { title: "Settings", subtitle: "Manage your workspace and preferences." },
  "/support": { title: "Support", subtitle: "We're here to help — find answers fast." },
};
