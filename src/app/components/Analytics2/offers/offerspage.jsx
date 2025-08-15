import React, { useEffect, useState } from "react";
import OfferCard from "./offerCard";
import KpiCards from "../Cardcomponent";
import OfferPieChartComponent from "./offersPieChart";
import { Spin } from "antd";
import clientApi from "@/app/helpers/ClientApi";
import { handleApiError } from "@/app/helpers/ErrorHandling";

export default function Offerspage() {


    const [data, setData] = useState([])
    const [loading, setLoading] = useState(true)
  
    useEffect(() => {
      getData();
    }, []);
  
    const getData = async () => {
      try {
        const response = await clientApi.get(`/analyticsv2/offers`);
        setData(response?.data);
        console.log("v2 data", response?.data)
        setLoading(false);
      } catch (error) {
        console.log(error, "error");
        handleApiError(error);
      } finally {
        setLoading(false);
      }
    };
  

  const kpiData = {
    title: "Total Offers",
    value: data?.offersLen || 0,
    iconPath: "/assests/analytics/dollar.svg",
    description: data?.expiredOffersCount+" expired offers",
    valuePrefix: "",
  };

  return (
    loading?      <div className="h-[90vh] bg-[#f9f9f9] flex items-center justify-center w-full">
            <Spin />
          </div>:
    <div className="grid grid-cols-12 gap-4 bg-[#F9F9F9] w-full min-h-[90vh] h-full">
      {" "}
      {/* Removed h-screen and overflow-hidden */}
      {/* Left Panel */}
      <div className="col-span-4 bg-gray-50  flex flex-col gap-4 pr-3">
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
          <OfferPieChartComponent data={data?.offersUsage} />
        </div>
      </div>
      {/* Right Panel */}
      <div className="col-span-8 bg-[#F9FAFB] pl-3">
        <div className="text-black font-medium text-lg self-start pb-3">
          Offer Performance ROI
        </div>
        <div className="grid grid-cols-2 gap-4">
          {data?.offers.map((item) => (
            <OfferCard key={item.offerCode} {...item} />
          ))}
        </div>
      </div>
    </div>
  );
}
