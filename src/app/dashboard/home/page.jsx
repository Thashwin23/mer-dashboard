// components/DashboardLayout.jsx
import React from "react";
import TransactionTablePanel from "@/app/components/dashboard/home/restaurantHomepage";
import CustomerInteractionPanel from "@/app/components/dashboard/home/customerBilling";
import CounterStatusCard from "@/app/components/dashboard/home/header";

const DashboardLayout = () => {
  return (
    <>
      <div className="bg-white">
        <CounterStatusCard />
        <div className="flex gap-1 justify-between relative min-h-screen bg-[#F9F9F9] pl-[5rem] ">
          <div className="max-w-full">
            <TransactionTablePanel />
          </div>
          <div className=" flex-shrink-0  w-[23rem] bg-white">
            <CustomerInteractionPanel />
          </div>
        </div>
      </div>
    </>
  );
};

export default DashboardLayout;
