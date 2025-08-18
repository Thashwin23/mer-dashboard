"use client";
import React, { useEffect, useState } from "react";
import KpiCards from "../Cardcomponent";
import BarChartComponent from "./BarChart";
import { Spin } from "antd";
import clientApi from "@/app/helpers/ClientApi";
import { Award } from "iconsax-react";
import { handleApiError } from "@/app/helpers/ErrorHandling";

export default function Customerpage() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    try {
      const response = await clientApi.get(`/analyticsv2/customers`);
      setData(response?.data);
      setLoading(false);
    } catch (error) {
      handleApiError(error);
    } finally {
      setLoading(false);
    }
  };

  const kpiData = [
    {
      title: "Churn Rate",
      value: data?.churnRate,
      iconPath: "/assests/analytics/arrow.svg",
      description: `${data?.churnedUsers} customers churned `,
      valueSuffix: "%",
    },
    {
      title: "Customer Acquisition Cost",
      value: data?.CAC,
      iconPath: "/assests/analytics/dollar.svg",
      description: "Per new customer",
      valuePrefix: "$",
    },
    {
      title: "Customer Retention Cost",
      value: data?.retentionCostPerCustomer,
      iconPath: "/assests/analytics/user.svg",
      description: "Per active customer",
      valuePrefix: "$",
    },
    {
      title: "Customer Lifetime Value",
      value: data?.CLV,
      iconPath: "/assests/analytics/arrowup.svg",
      description: "Estimated CLV",
      valuePrefix: "$",
    },
  ];

  return loading ? (
    <div className="h-[90vh] bg-[#f9f9f9] flex items-center justify-center w-full">
      <Spin />
    </div>
  ) : (
    <div className="bg-[#f9f9f9] min-h-screen w-full">
      <KpiCards data={kpiData} />
      <div className="grid grid-cols-12 w-full gap-4">
        <div className="col-span-8 bg-white mb-4 rounded-lg border mt-6">
          <div className="pt-3 pl-3 pb-2">
            <div className=" text-sm font-medium text-[#4A4A4A]">
              Monthly customers
            </div>
            <div className="text-xl font-bold text-gray-800 flex items-center gap-2">
              {data?.totalUniqueCustomers}
              <span className="text-[#36BC69] font-medium text-xs  block">
                {data?.customerChangePerc} from last month
              </span>
            </div>
          </div>

          <BarChartComponent data={data?.dailyNewCustomers} />
        </div>
        <div className="col-span-4 bg-[#fff] mb-4 rounded-lg border mt-6 flex flex-col">
          <div className="flex items-center gap-2 p-4 text-sm font-medium text-[#2c2c2c]">
            <Award color="purple" />{" "}
            <span className="font-bold text-lg ">Top Customers this month</span>
          </div>

          {data?.topSpendingCustomers?.map((i) => (
            <div className="border rounded-lg flex justify-between border-gray-200  bg-white  m-2 my-1 p-3 text-black">
              <div className="flex flex-col">
                <div className="font-semibold mb-2 col-span-2">{i.name}</div>
                <div className="flex text-xs gap-3">
                  <div className="font-normal">Claims: {i.totalClaims}</div> |
                  <div className="font-normal">
                    Total Spent: ${i.totalSpent}
                  </div>
                </div>
              </div>
              <div>
                {" "}
                <div className="font-semibold bg-purple-100 text-purple-600 rounded-full text-xs px-2 flex items-center py-1">
                  ${i.avgOrderValue.toFixed(2)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
