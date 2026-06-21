import StatCard from "../components/StatCard";
import RevenueChart from "../components/RevenueChart";
import TrafficDonut from "../components/TrafficDonut";
import RecentOrders from "../components/RecentOrders";
import TopProducts from "../components/TopProducts";
import { statCards } from "../data/mockData";

export default function Dashboard() {
  return (
    <>
      {/* stat cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card, i) => (
          <StatCard key={card.id} card={card} index={i} />
        ))}
      </section>

      {/* charts row */}
      <section className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RevenueChart />
        </div>
        <TrafficDonut />
      </section>

      {/* tables row */}
      <section className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RecentOrders />
        </div>
        <TopProducts />
      </section>
    </>
  );
}
