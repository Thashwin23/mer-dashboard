"use client";
import React from "react";
import { Pie } from "@ant-design/plots";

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

  const config = {
    data: dummyData.offersUsage,
    angleField: "value",
    colorField: "status",
    radius: 1,
    innerRadius: 0.6,
    legend: {
      color: {
        title: false,
        position: "bottom",
        rowPadding: 3,
      },
    },

    labels: [
      {
        text: (d) => (d.value > 0 ? d.value : ""), // Adapted to 'value' field
        style: {
          fontSize: 12,
          fontWeight: "bold",
        },
      },
    ],
    tooltip: {
      title: (d) => `${d.status}`,
      items: [],
    },
    scale: {
      // New scale configuration for explicit color mapping
      color: {
        relations: [
          ["No offer", "#A5B3B2"],
          ["Claimed", "#36BC69"],
          ["Pending", "#FACC15"],
          ["Cancelled", "#FF3C3C"],
        ],
      },
    },
    statistic: {
      title: false,
      content: {
        style: {
          fontSize: 18,
          fontWeight: 500,
        },
      },
    },
    height: 280,
    width: 320,
  };

  return <Pie {...config} />;
}
