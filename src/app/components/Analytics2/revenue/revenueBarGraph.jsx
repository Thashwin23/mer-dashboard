"use client";
import React from "react";
import { Column } from "@ant-design/charts";

export default function RevenueBarChartComponent() {
  const data = [
    { date: "2025-08-01", revenue: 12 },
    { date: "2025-08-02", revenue: 20 },
    { date: "2025-08-03", revenue: 8 },
    { date: "2025-08-04", revenue: 15 },
    { date: "2025-08-05", revenue: 25 },
  ];

  const config = {
    data,
    xField: "date",
    yField: "revenue",
    axis: {
      x: { labelFormatter: (i) => i.slice(0, 10), title: "Dates" },
      y: { tickCount: 15, title: "Revenue" },
    },

    columnWidthRatio: 1,
    color: "#36BC69",
    width: 1000,
    autoFit: true,
    height: 330,

    style: {
      radius: 10,
      maxWidth: 40,
      fill: "#36BC69",
    },
    tooltip: {
      items: [
        {
          name: "Total revenue",
          channel: "revenue",
          field: "revenue",
        },
      ],
    },
  };

  return <Column {...config} />;
}
