"use client";
import React from "react";
import KpiCards from "../Cardcomponent";
import BarChartComponent from "./BarChart";

export default function Customerpage() {
  const kpiData = [
    // {
    //   title: "Total Customers",
    //   value: "10,298",
    //   iconPath: "/assests/analytics/usergreen.svg",
    //   description: "Estimated +8.2% from last month",
    //   valuePrefix: "",
    // },
    {
      title: "Churn Rate",
      value: "3.6",
      iconPath: "/assests/analytics/arrow.svg",
      description: "45 customers churned",
      valueSuffix: "%",
    },
    {
      title: "Customer Acquisition Cost",
      value: "21.79",
      iconPath: "/assests/analytics/dollar.svg",
      description: "Per new customer",
      valuePrefix: "$",
    },
    {
      title: "Customer Retention Cost",
      value: "1.09",
      iconPath: "/assests/analytics/user.svg",
      description: "Per active customer",
      valuePrefix: "$",
    },
    {
      title: "Customer Lifetime Value",
      value: "1553",
      iconPath: "/assests/analytics/arrowup.svg",
      description: "Estimated CLV",
      valuePrefix: "$",
    },
  ];

  return (
    <div className="bg-[#f9f9f9] min-h-screen w-full">
      <KpiCards data={kpiData} />
      <div className="bg-white mb-4 rounded-lg  mt-6">
        <div className="font-medium text-black p-8 ">
          <div className="text-gray-600 text-sm">Total Customers this month</div>
          <div className="text-gray-800 text-2xl font-bold">35%</div>
          <div className="text-gray-700 text-sm">+23 from last month</div>
          <BarChartComponent />
        </div>
      </div>
    </div>
  );
}
