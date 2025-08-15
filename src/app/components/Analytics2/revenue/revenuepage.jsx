import React, { useEffect, useState } from "react";
import BarChartComponent from "../customers/BarChart";
import RevenueBarChartComponent from "./revenueBarGraph";
import KpiCards from "../Cardcomponent";
import RevCalc from "./revCalc";
import clientApi from "@/app/helpers/ClientApi";
import { handleApiError } from "@/app/helpers/ErrorHandling";
import { Spin } from "antd";

export default function Revenuepage() {



  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    try {
      const response = await clientApi.get(`/analyticsv2/revenue`);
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


  const revenueData = [
    {
      title: "Total revenue",
      value: data?.totalRevenue,
      iconPath: "/assests/analytics/dollar.svg",
      description: data?.revenueChange + "% change from last month",
      valuePrefix: "$",
    },
    {
      title: "Marketing spend",
      value: data?.totalSpent,
      iconPath: "/assests/analytics/arrow.svg",
      description: "Expenses on discounts given",
      valuePrefix: "$",
    },
    {
      title: "ROI",
      value: data?.totalROI,
      iconPath: "/assests/analytics/user.svg",
      description: "Per active customer",
      valueSuffix: "%",
    },
  ];
  return (
    loading ?
          <div className="h-[90vh] bg-[#f9f9f9] flex items-center justify-center w-full">
            <Spin />
          </div>
           :
      <div className="bg-[#f9f9f9] min-h-screen w-full">
        <KpiCards data={revenueData} />
        <div className="grid w-full grid-cols-12 gap-5">
          <div className="bg-white col-span-8 h-120 mb-4 rounded-lg border mt-6">
            <div className="pt-3 pl-3 pb-2">
              <div className=" text-lg font-semibold text-[#2c2c2c]">
               Total Sales this month
              </div>
            </div>
            <RevenueBarChartComponent data={data?.totalSales} />
          </div>
          <div className="bg-white col-span-4 h-120 mb-4 rounded-lg border mt-6">
            <RevCalc rev={data?.totalRevenue} spend={data?.totalSpent} />
          </div>
        </div>
      </div>
  );
}
