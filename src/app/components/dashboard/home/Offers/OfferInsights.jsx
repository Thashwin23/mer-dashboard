"use client";

import React from "react";

const OfferInsights = ({ data }) => {
  const totalRepeatVsFirst =
    (data?.repeatVsFirstTime?.firstTime || 0) +
      (data?.repeatVsFirstTime?.repeat || 0) || 1;

  const metrics = [
    { label: "Avg Order Value", value: data?.avgOrderValue || 0 },
    { label: "Total Revenue", value: data?.totalRevenue || 0 },
    { label: "Total Discounts", value: data?.totalDiscount || 0 },
    { label: "Total Claims", value: data?.totalClaims || 0 },
  ];

  return (
    <div className=" text-black p-4 rounded-lg flex w-full flex-col">
      {/* Header */}
      <div className="w-full flex justify-between mb-3">
        <div className="flex flex-col">
          <span className="text-gray-600 font-medium text-sm capitalize">
            Offer Analytics
          </span>
          <div className="text-lg text-green-500 font-bold">
            {data?.offerCode}
          </div>
        </div>
        <div className="flex flex-col">
          <span className="text-xs font-medium text-gray-600">
            Redemption Rate:
          </span>
          <span className="text-lg font-semibold text-gray-600">
            {data?.performance?.redemptionRatePercent || "0%"}
          </span>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 gap-4 w-full">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="p-3 border rounded-lg shadow-sm flex flex-col"
          >
            <span className="text-xs font-medium text-gray-600">
              {metric.label}
            </span>
            <span className="text-lg font-semibold text-gray-700">
              {metric.label === "Total Claims"
                ? metric.value
                : `$${metric.value}`}
            </span>
          </div>
        ))}
      </div>

      {/* Repeat vs First Time */}
      <div className="grid grid-cols-1 mt-4">
        <div className="flex flex-col w-full border-gray-300 border rounded-lg p-3">
          <span className="text-sm font-medium pb-4">
            Repeat vs First Time Users
          </span>

          {/* Progress Bar (Reversed) */}
          <div className="relative w-[300px] h-2 rounded-full bg-gray-200 overflow-hidden flex ml-6">
            {/* Repeat Bar - LEFT */}
            <div
              className="h-full bg-blue-400"
              style={{
                width: `${
                  data?.repeatVsFirstTime?.repeat &&
                  data?.repeatVsFirstTime?.firstTime
                    ? (
                        (data.repeatVsFirstTime.repeat /
                          (data.repeatVsFirstTime.repeat +
                            data.repeatVsFirstTime.firstTime)) *
                        100
                      ).toFixed(0) * 3
                    : 0
                }px`,
                borderTopLeftRadius: "9999px",
                borderBottomLeftRadius: "9999px",
              }}
            />

            {/* First Time Bar - RIGHT */}
            <div
              className="h-full bg-green-400"
              style={{
                width: `${
                  data?.repeatVsFirstTime?.repeat &&
                  data?.repeatVsFirstTime?.firstTime
                    ? (
                        (data.repeatVsFirstTime.firstTime /
                          (data.repeatVsFirstTime.repeat +
                            data.repeatVsFirstTime.firstTime)) *
                        100
                      ).toFixed(0) * 3
                    : 0
                }px`,
                borderTopRightRadius: "9999px",
                borderBottomRightRadius: "9999px",
              }}
            />
          </div>

          {/* Value Rectangles (Reversed) */}
          <div className="flex justify-between w-full mt-1 ">
            <div className="bg-blue-100 text-blue-800 px-2 py-[2px]  font-medium rounded text-xs">
              {data?.repeatVsFirstTime?.repeat || 0}
            </div>
            {/* <div className="flex gap-2 w-[300px] justify-center items-center ">
              <div
                className="h-2 text-xs font-medium text-black text-right"
                style={{
                  width: `${
                    (
                      (data?.repeatVsFirstTime?.repeat / totalRepeatVsFirst) *
                      100
                    ).toFixed(0) * 3
                  }px`,
                }}
              >
                Repeat
              </div>
              <div className="h-4 w-1 bg-gray-200 mt-1" />
              <div
                className="h-2 text-xs font-medium text-black"
                style={{
                  width: `${
                    (
                      (data?.repeatVsFirstTime?.firstTime /
                        totalRepeatVsFirst) *
                      100
                    ).toFixed(0) * 3
                  }px`,
                }}
              >
                First Time
              </div>
            </div> */}
            <div className="bg-green-100 text-green-800 px-2 py-[2px] font-medium rounded text-xs">
              {data?.repeatVsFirstTime?.firstTime || 0}
            </div>
          </div>

          {/* Labels (Reversed) */}
        </div>
      </div>
    </div>
  );
};

export default OfferInsights;
