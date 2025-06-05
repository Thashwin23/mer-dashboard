// components/DashboardLayout.jsx
import React from "react";
import TransactionTablePanel from "@/app/components/dashboard/home/Home/restaurantHomepage";
import CustomerInteractionPanel from "@/app/components/dashboard/home/Home/customerBilling";
import CounterStatusCard from "@/app/components/dashboard/home/Home/header";
import { serverApi } from "@/app/helpers/ServerApi";

export const dynamic = "force-dynamic";

export default async function DashboardLayout() {
  try {
    const api = serverApi();
    const [overviewData] = await Promise.all([
      api.get("dashboard/merchantDetails"),
    ]);
    console.log(overviewData, "overviewData");
    return (
      <>
        <div className="bg-white">
          {/* Header */}
          <CounterStatusCard data={overviewData?.data?.merchantDetails} />

          {/* Grid layout for main content */}
          <div className="grid grid-cols-12 min-h-screen bg-[#F9F9F9]  pl-[5rem] gap-1 relative">
            {/* Left Panel: Transaction Table */}
            <div className=" col-span-9 max-w-full overflow-x-auto pr-4 mt-4">
              <TransactionTablePanel data={overviewData?.data} />
            </div>

            {/* Right Panel: Customer Interaction */}
            <div className=" col-span-3  bg-white ">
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
