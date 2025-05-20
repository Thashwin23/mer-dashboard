// components/DashboardLayout.jsx
import React from "react";
import TransactionTablePanel from "@/app/components/dashboard/home/restaurantHomepage";
import CustomerInteractionPanel from "@/app/components/dashboard/home/customerBilling";
import CounterStatusCard from "@/app/components/dashboard/home/header";
import apiClient from "@/app/helpers/interceptor";

export default async function DashboardLayout() {
  try {
    const [overviewData] = await Promise.all([
      apiClient.get("dashboard/merchantDetails"),
    ]);

    return (
      <>
        <div className="bg-white">
          <CounterStatusCard />
          <div className="flex gap-1 justify-between relative min-h-screen bg-[#F9F9F9] pl-[5rem] ">
            <div className="max-w-full">
              <TransactionTablePanel data={overviewData?.data} />
            </div>
            <div className=" flex-shrink-0  w-[23rem] bg-white">
              <CustomerInteractionPanel />
            </div>
          </div>
        </div>
      </>
    );
  } catch (error) {
    console.error("Error fetching data:", error);
    return <div>Error loading data...</div>;
  }
}
