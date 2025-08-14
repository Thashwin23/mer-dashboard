"use client";
import React from "react";
import { Column } from "@ant-design/charts";

export default function OfferPieChartComponent() {
  const dummyData = {
    offersUsage: [
      {
        status: "No offer",
        value: 150,
      },
      {
        status: "Claimed",
        value: 350,
      },
      {
        status: "Pending",
        value: 100,
      },
      {
        status: "Cancelled",
        value: 50,
      },
    ],
  };
  const totalValue = dummyData.offersUsage.reduce(
    (sum, item) => sum + item.value,
    0
  );

  const config = {
    data: dummyData.offersUsage,
    angleField: "value",
    colorField: "status",
    radius: 1,
    innerRadius: 0.6,
    legend: {
      position: "bottom",
    },
    color: ["#B8C4D6", "#4CAF50", "#FFC107", "#F44336"],
    label: {
      type: "inner",
      content: "",
    },
    statistic: {
      title: false,
      content: {
        content: `Total: ${totalValue}`,
        style: {
          fontSize: 18,
          fontWeight: 500,
        },
      },
    },
    height: 220,
    padding: [20, 0, 20, 0],
  };

  return <Pie {...config} />;
}
