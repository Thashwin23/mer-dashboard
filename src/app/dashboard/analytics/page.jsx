// app/dashboard/home/analytics/page.jsx (or similar)
import dynamic from "next/dynamic";

// Lazy load client components (optional but good for perf)
const AnalyticsChart = dynamic(
  () => import("@/app/components/dashboard/home/Analytics/AnalyticsChart"),
  { ssr: false }
);
const AnalyticsSummaryCards = dynamic(
  () => import("@/app/components/dashboard/home/Analytics/AnaltyicsSummary"),
  { ssr: false }
);
const AnalyticsTableSection = dynamic(
  () => import("@/app/components/dashboard/home/Analytics/AnalyticsTable"),
  { ssr: false }
);

const RestaurantSummary = dynamic(
  () => import("@/app/components/dashboard/home/Analytics/RestaurantSummary"),
  { ssr: false }
);

const CustomerTrends = dynamic(
  () => import("@/app/components/dashboard/home/Analytics/CustomerTrends"),
  { ssr: false }
);

export default async function AnalyticsLayout() {
  // When you're ready, fetch data here:
  // const res = await fetch(...);
  // const data = await res.json();

  return (
    <div className="bg-white w-full min-h-[100vh]">
      {/* <div >
        <AnalyticsChart />
      </div> */}
      <div>
        <AnalyticsSummaryCards />
      </div>

      <div className="flex gap-[1rem] h-[50vh]">
        <div className="w-[50%]">
          <RestaurantSummary />
        </div>
        <div className="w-[50%] ">
          <AnalyticsTableSection />
        </div>
      </div>
      <div>
        <CustomerTrends />
      </div>
    </div>
  );
}
