"use client";
import { Segmented } from "antd";
import { useState } from "react";
import dynamic from "next/dynamic";

// Lazy load client components
const ChartComponent = dynamic(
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

export default function AnalyticsLayout() {
  const [leftValue, setLeftValue] = useState("Total Orders");
  const [rightValue, setRightValue] = useState("1M");

  const leftOptions = ["Total Orders", "Avg Order Value", "Offers redeemed"];
  const rightOptions = ["1W", "1M", "ALL"];

  return (
    <div className="w-full min-h-[100vh] bg-[#f9f9f9]">
      <div className="w-full max-w-[78rem] mx-auto pt-4">
        <div className="flex justify-between items-center p-2 bg-[#f9f9f9] rounded-md">
          {/* Left Segment Group */}
          <Segmented
            options={leftOptions}
            value={leftValue}
            onChange={setLeftValue}
            block
            size="middle"
            className="bg-[#f9f9f9] text-sm"
            renderItem={(label, { checked }) => (
              <div
                className={`px-3 py-1 rounded-md text-sm font-medium ${
                  checked
                    ? "bg-[#eaf4e7] text-[#36bc69]"
                    : "bg-[#e6e6e6] text-[#6e6e6e]"
                }`}
              >
                {label}
              </div>
            )}
          />

          {/* Right Segment Group */}
          <Segmented
            options={rightOptions}
            value={rightValue}
            onChange={setRightValue}
            block
            size="middle"
            className="bg-[#f9f9f9] text-sm"
            renderItem={(label, { checked }) => (
              <div
                className={`px-3 py-1 rounded-full text-sm font-medium ${
                  checked ? "bg-black text-white" : "bg-transparent text-black"
                }`}
              >
                {label}
              </div>
            )}
          />
        </div>

        <div className="border rounded-lg shadow-sm mb-[2rem]">
          <ChartComponent />
        </div>

        <div>
          <AnalyticsSummaryCards />
        </div>

        <div className="flex mt-[4rem] gap-[1rem] h-[50vh]">
          <div className="w-[50%]">
            <div className="text-[#636363] text-[24px] font-bold mb-[1rem]">
              Restaurant summary
            </div>
            <RestaurantSummary />
          </div>
          <div className="w-[50%]">
            <div className="text-[#636363] text-[24px] font-bold mb-[1rem]">
              Active offers summary
            </div>
            <div className="rounded-lg shadow-sm analytics-table">
              <AnalyticsTableSection />
            </div>
          </div>
        </div>

        <div className="mt-[4rem]">
          <div className="text-[#636363] text-[24px] font-bold mb-[1rem]">
            Customer trends
          </div>
          <CustomerTrends />
        </div>
      </div>
    </div>
  );
}
