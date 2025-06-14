"use client";
import { Segmented } from "antd";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import clientApi from "@/app/helpers/ClientApi";
import { handleApiError } from "@/app/helpers/ErrorHandling";
import getMetricKey from "@/app/components/dashboard/home/Analytics/helper/filterfunction";

// Lazy load components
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

const DemoScatter = dynamic(() =>
  import("@/app/components/dashboard/home/Analytics/chart")
);

export default function AnalyticsLayout() {
  const [summaryData, setSummaryData] = useState({});
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const [filterData, setFilterData] = useState([]);
  const [leftValue, setLeftValue] = useState("Total Orders");
  const [rightValue, setRightValue] = useState("1W");

  const leftOptions = ["Total Orders", "Avg Order Value", "Offers redeemed"];
  const rightOptions = ["1W", "1M", "ALL"];

  const filterMap = {
    "1W": "week",
    "1M": "month",
    ALL: "all",
  };

  // 🔁 Fetch summary once
  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const response = await clientApi.get("/merchant/summary");
        setSummaryData(response.data);
      } catch (error) {
        handleApiError(error);
      }
    };

    fetchSummary();
  }, []);

  useEffect(() => {
    const fetchScatterData = async () => {
      setLoading(true);
      try {
        const response = await clientApi.get("/merchant/scatter");
        setData(response.data);
      } catch (error) {
        handleApiError(error);
      } finally {
        setLoading(false);
      }
    };
    fetchScatterData();
  }, []);

  // 🔁 Fetch filterData every time `rightValue` changes
  useEffect(() => {
    const fetchFilterData = async () => {
      try {
        const filterKey = filterMap[rightValue];
        const response = await clientApi.get(
          `/merchant/orders?filter=${filterKey}`
        );
        setFilterData(response.data);
      } catch (error) {
        handleApiError(error);
      }
    };

    fetchFilterData();
  }, [rightValue]);

  return (
    <div className="w-full bg-[#f9f9f9] h-auto">
      <div className="w-full max-w-[78rem] mx-auto pt-4">
        <div className="flex justify-between items-center p-2 bg-[#f9f9f9] rounded-md">
          {/* Left Segment */}
          <Segmented
            options={leftOptions}
            value={leftValue}
            onChange={setLeftValue}
            size="middle"
            className="custom-segment custom-left"
          />

          <Segmented
            options={rightOptions}
            value={rightValue}
            onChange={setRightValue}
            size="middle"
            className="custom-segment custom-right"
          />
        </div>

        <div className="border rounded-lg shadow-sm mb-[2rem] mt-4">
          <ChartComponent
            data={filterData?.breakdown}
            metric={getMetricKey(leftValue)}
          />
        </div>

        <div>
          <AnalyticsSummaryCards
            data={filterData?.summary}
            change={filterData?.summaryChange}
          />
        </div>

        <div className="flex mt-[4rem] gap-[1.5rem] items-stretch">
          {/* LEFT COLUMN */}
          <div className="w-1/2 flex flex-col gap-[2rem]">
            <div>
              <div className="text-[#636363] text-[24px] font-bold mb-[1rem]">
                Restaurant summary
              </div>
              <RestaurantSummary data={summaryData?.restaurantSummary} />
            </div>
            <div>
              <div className="text-[#636363] text-[24px] font-bold mb-[1rem]">
                Customer trends
              </div>
              <CustomerTrends data={summaryData?.trends} />
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="w-1/2 flex flex-col gap-[2rem] ">
            <div className=" w-full flex flex-col">
              <div className="text-[#636363] text-[24px] font-bold mb-[1rem]">
                Active offers summary
              </div>
              <div className=" rounded-lg shadow-sm analytics-table">
                <AnalyticsTableSection data={summaryData?.activeOffers} />
              </div>
            </div>
            <div className="w-full flex flex-col ">
              <div className="text-[#636363] text-[24px] font-bold mb-[1rem]">
                Week wise Offer claim
              </div>
              <div className="  rounded-lg shadow-sm bg-white min-h-[25rem] ">
                <DemoScatter data={data} loading={loading} />
              </div>
              -
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
