// Mock dataset powering the Nova analytics dashboard.
// In a real app these would come from an API / React Query.

export const revenueData = [
  { month: "Jan", revenue: 38200, users: 2400, target: 35000 },
  { month: "Feb", revenue: 42100, users: 2210, target: 38000 },
  { month: "Mar", revenue: 39800, users: 2290, target: 41000 },
  { month: "Apr", revenue: 51300, users: 3490, target: 44000 },
  { month: "May", revenue: 48700, users: 3800, target: 47000 },
  { month: "Jun", revenue: 61200, users: 4300, target: 50000 },
  { month: "Jul", revenue: 67400, users: 4720, target: 54000 },
  { month: "Aug", revenue: 72100, users: 5100, target: 58000 },
  { month: "Sep", revenue: 69800, users: 5300, target: 62000 },
  { month: "Oct", revenue: 81500, users: 6100, target: 66000 },
  { month: "Nov", revenue: 93200, users: 6900, target: 70000 },
  { month: "Dec", revenue: 104800, users: 7800, target: 75000 },
];

export const trafficSources = [
  { name: "Organic Search", value: 42, color: "#7c5cff" },
  { name: "Direct", value: 27, color: "#22d3ee" },
  { name: "Social", value: 18, color: "#f472b6" },
  { name: "Referral", value: 13, color: "#34d399" },
];

export const sparkline = (seed) =>
  Array.from({ length: 12 }, (_, i) => ({
    x: i,
    y: 40 + Math.sin(i / 1.5 + seed) * 18 + i * 2.2 + (seed * 3) % 10,
  }));

export const statCards = [
  {
    id: "revenue",
    label: "Total Revenue",
    value: "$104,800",
    delta: 12.5,
    up: true,
    accent: "#7c5cff",
    spark: sparkline(1),
  },
  {
    id: "users",
    label: "Active Users",
    value: "7,842",
    delta: 8.2,
    up: true,
    accent: "#22d3ee",
    spark: sparkline(3),
  },
  {
    id: "conversion",
    label: "Conversion Rate",
    value: "3.84%",
    delta: -1.4,
    up: false,
    accent: "#f472b6",
    spark: sparkline(5),
  },
  {
    id: "session",
    label: "Avg. Session",
    value: "4m 32s",
    delta: 5.1,
    up: true,
    accent: "#34d399",
    spark: sparkline(7),
  },
];

export const recentOrders = [
  { id: "#NV-9281", customer: "Aisha Malik", email: "aisha@flux.io", amount: "$1,290", status: "Paid", date: "2 min ago", avatar: "AM", color: "#7c5cff" },
  { id: "#NV-9280", customer: "Liam Carter", email: "liam@northwind.com", amount: "$540", status: "Pending", date: "18 min ago", avatar: "LC", color: "#22d3ee" },
  { id: "#NV-9279", customer: "Sofia Rossi", email: "sofia@helix.dev", amount: "$3,120", status: "Paid", date: "1 hr ago", avatar: "SR", color: "#f472b6" },
  { id: "#NV-9278", customer: "Noah Kim", email: "noah@arcadia.app", amount: "$210", status: "Failed", date: "2 hr ago", avatar: "NK", color: "#fbbf24" },
  { id: "#NV-9277", customer: "Emma Stone", email: "emma@vertex.co", amount: "$870", status: "Paid", date: "3 hr ago", avatar: "ES", color: "#34d399" },
];

export const topProducts = [
  { name: "Nova Pro Plan", sales: 1284, revenue: "$38.4k", pct: 92 },
  { name: "Team Workspace", sales: 942, revenue: "$24.1k", pct: 74 },
  { name: "API Add-on", sales: 631, revenue: "$12.7k", pct: 51 },
  { name: "Storage Boost", sales: 418, revenue: "$6.2k", pct: 33 },
];
