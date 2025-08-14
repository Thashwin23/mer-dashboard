import React from "react";
import BarChartComponent from "../customers/BarChart";
import RevenueBarChartComponent from "./revenueBarGraph";
import KpiCards from "../Cardcomponent";

export default function Revenuepage() {
  const revenueData = [
    {
      title: "Total revenue",
      value: "45,650",
      iconPath: "/assests/analytics/arrow.svg",
      description: "45 customers churned",
      valuePrefix: "$",
    },
    {
      title: "Marketing spend",
      value: "1200",
      iconPath: "/assests/analytics/dollar.svg",
      description: "Per new customer",
      valuePrefix: "$",
    },
    {
      title: "ROI",
      value: "64.8",
      iconPath: "/assests/analytics/user.svg",
      description: "Per active customer",
      valueSuffix: "%",
    },
  ];
  return (
    <div className="bg-[#f9f9f9] min-h-screen w-full">
      <KpiCards data={revenueData} />
      <div className="bg-white h-96 mb-4 rounded-lg border mt-6">
        <div className="pt-3 pl-3 pb-2">
          <div className=" text-sm font-medium text-[#4A4A4A]">
            Monthly revenue
          </div>
        </div>
        <RevenueBarChartComponent />
      </div>
    </div>
  );
}
