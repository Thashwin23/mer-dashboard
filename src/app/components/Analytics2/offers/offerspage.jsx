import React from "react";
import OfferCard from "./offerCard";
import KpiCards from "../Cardcomponent";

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

  const kpiData = [
    {
      title: "Total Offers",
      value: "23",
      iconPath: "/assests/analytics/dollar.svg",
      description: "3 expiring soon",
      valuePrefix: "",
    },
  ];

  return (
    <div className="grid grid-cols-12  h-screen bg-gray-50 w-full">
      {/* Left Panel - Fixed */}
      <div className="col-span-4 bg-white  overflow-hidden w-full">
        <div className="flex flex-col w-full gap-2">
          <KpiCards data={kpiData} />
        </div>
        <h2 className="text-lg font-bold mb-4">Left Section (Fixed)</h2>
        <p>Content stays fixed while right section scrolls...</p>
      </div>

      {/* Right Panel - Scrollable */}
      <div className="col-span-8 bg-white overflow-y-auto">
        <div className="p-4">
          {" "}
          <div className="flex flex-wrap gap-4">
            {performanceData.map((item) => (
              <OfferCard key={item.id} {...item} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
