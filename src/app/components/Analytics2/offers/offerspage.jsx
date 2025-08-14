import React from "react";
import OfferCard from "./offerCard";
import KpiCards from "../Cardcomponent";
import OfferPieChartComponent from "./offersPieChart";

export default function Offerspage() {
  const performanceData = [
    {
      id: 1,
      title: "OFFER30",
      roi: 175,
      conversionRate: "70.8%",
      cost: 850,
      revenue: 2340,
    },
    {
      id: 2,
      title: "LUNCH20",
      roi: 200,
      conversionRate: "60.0%",
      cost: 600,
      revenue: 1800,
    },
    {
      id: 3,
      title: "BRUNCH50",
      roi: 144,
      conversionRate: "37.5%",
      cost: 400,
      revenue: 975,
    },
    {
      id: 4,
      title: "DINNER15",
      roi: 162,
      conversionRate: "55.2%",
      cost: 720,
      revenue: 1880,
    },
    {
      id: 5,
      title: "HAPPYHOUR",
      roi: 215,
      conversionRate: "80.1%",
      cost: 550,
      revenue: 1732,
    },
    {
      id: 6,
      title: "2FOR1",
      roi: 190,
      conversionRate: "65.7%",
      cost: 900,
      revenue: 2610,
    },
  ];

  const kpiData = {
    title: "Total Offers",
    value: "23",
    iconPath: "/assests/analytics/dollar.svg",
    description: "3 expiring soon",
    valuePrefix: "",
  };

  return (
    <div className="grid grid-cols-12 gap-4 bg-[#F9F9F9] w-full h-screen">
      {" "}
      {/* Removed h-screen and overflow-hidden */}
      {/* Left Panel */}
      <div className="col-span-3 bg-gray-50  flex flex-col gap-4 pr-3">
        <div className="bg-[#ffffff] p-4 px-2 rounded-xl border flex items-center  gap-3">
          {/* Icon from public/assets/analytics/ */}
          <div className="w-12 h-12 flex-shrink-0">
            <img
              src={kpiData?.iconPath}
              alt={kpiData?.title}
              className="w-full h-full object-contain"
            />
          </div>

          {/* Text content */}
          <div className="flex flex-col gap-1">
            <div className="text-sm text-[#4A4A4A] font-normal">
              {kpiData?.title}
            </div>
            <p className="text-2xl font-bold text-gray-800">
              {kpiData?.valuePrefix}
              {kpiData?.value}
              {kpiData?.valueSuffix}
            </p>
            {kpiData?.description && (
              <div className="text-xs text-[#151515] font-medium">
                {kpiData?.description}
              </div>
            )}
          </div>
        </div>
        <div className="bg-white h-80 mb-4 rounded-lg  border mt-3 flex flex-col items-center justify-center">
          <div className="text-black font-medium text-lg self-start p-3">
            Offer usage
          </div>
          <OfferPieChartComponent />
        </div>
      </div>
      {/* Right Panel */}
      <div className="col-span-9 bg-[#F9FAFB] pl-3">
        <div className="text-black font-medium text-lg self-start pb-3">
          Offer Performance ROI
        </div>
        <div className="grid grid-cols-2 gap-4">
          {performanceData.map((item) => (
            <OfferCard key={item.id} {...item} />
          ))}
        </div>
      </div>
    </div>
  );
}
