"use client";
import React, { useEffect, useState } from "react";
import TransactionTablePanel from "@/app/components/dashboard/home/Home/restaurantHomepage";
import CustomerInteractionPanel from "@/app/components/dashboard/home/Home/customerBilling";
import CounterStatusCard from "@/app/components/dashboard/home/Home/header";
import TourGuide from "@/app/components/dashboard/home/Tour/TourGuide";
import clientApi from "@/app/helpers/ClientApi";
import { Spin } from "antd";
import PromoBanner from "@/app/components/Banner/Banner";
import TableQRDrawer from "@/app/components/dashboard/home/Home/TableQrDrawer";
import { handleApiError } from "@/app/helpers/ErrorHandling";

export const dynamic = "force-dynamic";

export default function DashboardLayout() {
  const [overviewData, setOverviewData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const fetchOverviewData = async (showLoader = false) => {
    if (showLoader) setLoading(true);
    try {
      const response = await clientApi.get("dashboard/merchantDetails");
      setOverviewData(response.data);
    } catch (error) {
      handleApiError(error);
    } finally {
      if (showLoader) setLoading(false);
    }
  };

  useEffect(() => {
    fetchOverviewData(true);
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
      <div className="grid grid-cols-12 min-h-screen bg-[#F9F9F9] pl-[4rem] gap-2 relative">
        {/* Left Panel: Transaction Table */}
        <div className="col-span-12 max-w-[90%] mt-3">
          {/* {overviewData?.ongoingOffersCount > 0 && (
            <PromoBanner
              title="Grow Your In-Store Presence"
              description="Use the table QR code to let customers browse your restaurant page and offers while they dine."
              buttonText="View Table QR"
              onButtonClick={() => setIsDrawerOpen(true)}
              svgSrc="/assests/tableQrCode.svg"
            />
          )} */}

          <TableQRDrawer
            open={isDrawerOpen}
            onClose={() => setIsDrawerOpen(false)}
            id={overviewData?.merchantDetails?.counterId} // pass your real ID here
          />
          <TransactionTablePanel data={overviewData} />
        </div>

        {/* Right Panel: Customer Interaction */}
        {/* <div className="col-span-3 bg-white sticky top-32 h-[calc(100vh-8rem)] overflow-hidden">
          <CustomerInteractionPanel
            data={overviewData?.merchantDetails}
            fetchOverviewData={fetchOverviewData}
          />
        </div> */}
      </div>

      <TourGuide
        data={overviewData?.subInfo}
        count={overviewData?.ongoingOffersCount}
        merchantData={overviewData?.merchantDetails}
      />
    </div>
  );
}
