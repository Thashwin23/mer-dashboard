"use client";
import React from "react";
import KpiCards from "../Cardcomponent";
import BarChartComponent from "./BarChart";

export default function Customerpage() {
  const kpiData = [
    {
      title: "Total Customers",
      value: "10,298",
      iconPath: "/assests/analytics/usergreen.svg",
      description: "Estimated +8.2% from last month",
      valuePrefix: "",
    },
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
      <div className="bg-white h-96 mb-4 rounded-lg  mt-6">
        <div className="font-medium text-black p-2 ">
          Monthly customer activity
        </div>
        <BarChartComponent />
      </div>
    </div>
  );
}
