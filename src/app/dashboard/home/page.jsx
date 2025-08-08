"use client";
import React, { useEffect, useState } from "react";
import TransactionTablePanel from "@/app/components/dashboard/home/Home/restaurantHomepage";
import CustomerInteractionPanel from "@/app/components/dashboard/home/Home/customerBilling";
import CounterStatusCard from "@/app/components/dashboard/home/Home/header";
import TourGuide from "@/app/components/dashboard/home/Tour/TourGuide";
import clientApi from "@/app/helpers/ClientApi";
import { Spin } from "antd";

export const dynamic = "force-dynamic";

export default function DashboardLayout() {
  const [overviewData, setOverviewData] = useState(null);
  const [loading, setLoading] = useState(false);
  console.log(overviewData, "overviewData");

  useEffect(() => {
    const fetchOverviewData = async () => {
      setLoading(true);
      try {
        const response = await clientApi.get("dashboard/merchantDetails");
        setOverviewData(response.data);
      } catch (error) {
        console.error("Failed to fetch dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOverviewData();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-white">
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div className="bg-white">
      {/* Header */}
      <CounterStatusCard data={overviewData?.merchantDetails} />

      {/* Grid layout for main content */}
      <div className="grid grid-cols-12 min-h-screen bg-[#F9F9F9] pl-[5rem] gap-1 relative">
        {/* Left Panel: Transaction Table */}
        <div className="col-span-9 max-w-full overflow-x-auto pr-4 mt-4">
          <TransactionTablePanel data={overviewData} />
        </div>

        {/* Right Panel: Customer Interaction */}
        <div className="col-span-3 bg-white">
          <CustomerInteractionPanel data={overviewData?.merchantDetails} />
        </div>
      </div>

      <TourGuide
        data={overviewData?.subInfo}
        count={overviewData?.ongoingoffers}
      />
    </div>
  );
}
