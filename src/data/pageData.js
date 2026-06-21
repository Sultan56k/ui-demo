// Extra mock data for the inner pages.

export const weeklyEngagement = [
  { day: "Mon", sessions: 1240, signups: 180 },
  { day: "Tue", sessions: 1680, signups: 240 },
  { day: "Wed", sessions: 1420, signups: 210 },
  { day: "Thu", sessions: 2010, signups: 320 },
  { day: "Fri", sessions: 2380, signups: 410 },
  { day: "Sat", sessions: 1890, signups: 290 },
  { day: "Sun", sessions: 1510, signups: 220 },
];

export const deviceSplit = [
  { name: "Desktop", value: 58, color: "#7c5cff" },
  { name: "Mobile", value: 34, color: "#22d3ee" },
  { name: "Tablet", value: 8, color: "#f472b6" },
];

export const analyticsKpis = [
  { label: "Page Views", value: "1.24M", delta: 9.3, up: true, accent: "#7c5cff" },
  { label: "Bounce Rate", value: "38.2%", delta: -2.1, up: true, accent: "#34d399" },
  { label: "Avg. Time", value: "3m 12s", delta: 4.5, up: true, accent: "#22d3ee" },
  { label: "New vs Return", value: "62 / 38", delta: 1.8, up: true, accent: "#f472b6" },
];

export const customers = [
  { name: "Aisha Malik", email: "aisha@flux.io", plan: "Pro", spend: "$4,290", status: "Active", joined: "Jan 2024", avatar: "AM", color: "#7c5cff" },
  { name: "Liam Carter", email: "liam@northwind.com", plan: "Team", spend: "$12,540", status: "Active", joined: "Mar 2024", avatar: "LC", color: "#22d3ee" },
  { name: "Sofia Rossi", email: "sofia@helix.dev", plan: "Enterprise", spend: "$38,120", status: "Active", joined: "Nov 2023", avatar: "SR", color: "#f472b6" },
  { name: "Noah Kim", email: "noah@arcadia.app", plan: "Free", spend: "$0", status: "Churned", joined: "May 2024", avatar: "NK", color: "#fbbf24" },
  { name: "Emma Stone", email: "emma@vertex.co", plan: "Pro", spend: "$2,870", status: "Active", joined: "Feb 2024", avatar: "ES", color: "#34d399" },
  { name: "James Lee", email: "james@orbit.io", plan: "Team", spend: "$8,640", status: "Trial", joined: "Jun 2024", avatar: "JL", color: "#7c5cff" },
  { name: "Olivia Brown", email: "olivia@nimbus.co", plan: "Pro", spend: "$3,410", status: "Active", joined: "Apr 2024", avatar: "OB", color: "#22d3ee" },
  { name: "Mason Diaz", email: "mason@quanta.dev", plan: "Free", spend: "$120", status: "Trial", joined: "Jun 2024", avatar: "MD", color: "#f472b6" },
];

export const allOrders = [
  { id: "#NV-9281", customer: "Aisha Malik", product: "Nova Pro Plan", amount: "$1,290", status: "Paid", date: "Jun 21, 2026", avatar: "AM", color: "#7c5cff" },
  { id: "#NV-9280", customer: "Liam Carter", product: "Team Workspace", amount: "$540", status: "Pending", date: "Jun 21, 2026", avatar: "LC", color: "#22d3ee" },
  { id: "#NV-9279", customer: "Sofia Rossi", product: "Enterprise Suite", amount: "$3,120", status: "Paid", date: "Jun 20, 2026", avatar: "SR", color: "#f472b6" },
  { id: "#NV-9278", customer: "Noah Kim", product: "API Add-on", amount: "$210", status: "Failed", date: "Jun 20, 2026", avatar: "NK", color: "#fbbf24" },
  { id: "#NV-9277", customer: "Emma Stone", product: "Storage Boost", amount: "$870", status: "Paid", date: "Jun 19, 2026", avatar: "ES", color: "#34d399" },
  { id: "#NV-9276", customer: "James Lee", product: "Team Workspace", amount: "$540", status: "Paid", date: "Jun 19, 2026", avatar: "JL", color: "#7c5cff" },
  { id: "#NV-9275", customer: "Olivia Brown", product: "Nova Pro Plan", amount: "$1,290", status: "Refunded", date: "Jun 18, 2026", avatar: "OB", color: "#22d3ee" },
  { id: "#NV-9274", customer: "Mason Diaz", product: "API Add-on", amount: "$210", status: "Pending", date: "Jun 18, 2026", avatar: "MD", color: "#f472b6" },
];

export const transactions = [
  { id: "TXN-58213", type: "Payout", method: "Bank ••4821", amount: "+$8,420", positive: true, date: "Jun 21, 2026", status: "Completed" },
  { id: "TXN-58212", type: "Subscription", method: "Visa ••2491", amount: "-$1,290", positive: false, date: "Jun 21, 2026", status: "Completed" },
  { id: "TXN-58211", type: "Refund", method: "Visa ••7732", amount: "-$210", positive: false, date: "Jun 20, 2026", status: "Processing" },
  { id: "TXN-58210", type: "Subscription", method: "Mastercard ••1180", amount: "-$540", positive: false, date: "Jun 20, 2026", status: "Completed" },
  { id: "TXN-58209", type: "Payout", method: "Bank ••4821", amount: "+$12,900", positive: true, date: "Jun 19, 2026", status: "Completed" },
];

export const faqs = [
  { q: "How do I upgrade my plan?", a: "Head to Settings → Billing and choose any plan. Upgrades are prorated and take effect instantly." },
  { q: "Can I export my analytics data?", a: "Yes. On the Analytics page, use the Export button to download CSV or PDF reports for any date range." },
  { q: "How are payouts scheduled?", a: "Payouts run automatically every Monday for the prior week's balance, sent to your connected bank account." },
  { q: "Is my data secure?", a: "All data is encrypted at rest and in transit (AES-256 / TLS 1.3). We are SOC 2 Type II compliant." },
  { q: "How do I invite team members?", a: "Go to Settings → Team and send an invite by email. Seats are billed per active member." },
];
