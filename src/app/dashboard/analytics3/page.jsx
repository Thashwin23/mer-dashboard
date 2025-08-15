"use client";
import AnalyticsSummaryCards from "@/app/components/dashboard/home/Analytics/AnaltyicsSummary";
import ChartComponent from "@/app/components/dashboard/home/Analytics/AnalyticsChart";
import AnalyticsTableSection from "@/app/components/dashboard/home/Analytics/AnalyticsTable";
import OrderAnalyticsWithEarnings from "@/app/components/dashboard/home/Analytics/AnalyticsWithGrowthPlan";
import CustomerTrends from "@/app/components/dashboard/home/Analytics/CustomerTrends";
import getMetricKey from "@/app/components/dashboard/home/Analytics/helper/filterfunction";
import RestaurantSummary from "@/app/components/dashboard/home/Analytics/RestaurantSummary";
import clientApi from "@/app/helpers/ClientApi";
import { handleApiError } from "@/app/helpers/ErrorHandling";
import { Segmented, Spin } from "antd";
import { useEffect, useState } from "react";

export default function AnalyticsLayout() {
  const [summaryData, setSummaryData] = useState({});
  const [filterData, setFilterData] = useState([]);
  const [loading, setLoading] = useState(false); // ⬅️ Shared loading state

  const [leftValue, setLeftValue] = useState("Total Orders");
  const [rightValue, setRightValue] = useState("1W");

  const leftOptions = ["Total Orders", "Avg Order Value", "Offers redeemed"];
  const rightOptions = ["1W", "1M"];

  const filterMap = {
    "1W": "week",
    "1M": "month",
    ALL: "all",
  };

  // 🔁 Fetch summary once
  useEffect(() => {
    const fetchSummary = async () => {
      setLoading(true);
      try {
        const response = await clientApi.get("/merchant/summary");
        setSummaryData(response.data);
      } catch (error) {
        handleApiError(error);
      } finally {
        setLoading(false);
      }
    };

    fetchSummary();
  }, []);

  // 🔁 Fetch filterData on rightValue change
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
    <div className="w-full bg-[#f9f9f9] h-auto pb-14">
      <div className="w-full max-w-[78rem] mx-auto pt-4">
        {/* Top filter controls */}

        {/* 🌀 Show spinner while loading */}
        {loading ? (
          <div className="flex justify-center items-center min-h-[100vh]">
            <Spin size="large" />
          </div>
        ) : (
          <>
            <div className="flex justify-between items-center bg-[#f9f9f9] rounded-md">
              <Segmented
                options={leftOptions}
                value={leftValue}
                onChange={setLeftValue}
                size="middle"
                className="px-3 bg-[#2c2c2c] text-white"
                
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
              <div className=" flex justify-between m-3 ml-4 text-[#636363] text-lg font-bold ">
                {leftValue} - {rightValue}
              </div>
              <ChartComponent
                leftvalue={leftValue}
                data={filterData?.breakdown}
                metric={getMetricKey(leftValue)}
              />
            </div>

            <AnalyticsSummaryCards
              data={filterData?.summary}
              change={filterData?.summaryChange}
            />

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
              <div className="w-1/2 flex flex-col gap-[8px]">
                <div className="text-[#636363] text-[24px] font-bold mb-[1rem]">
                  Active offers summary
                </div>
                <div className="rounded-lg shadow-sm analytics-table">
                  <AnalyticsTableSection data={summaryData?.activeOffers} />
                </div>
              </div>
            </div>

            {/* <OrderAnalyticsWithEarnings /> */}
          </>
        )}
      </div>
    </div>
  );
}
