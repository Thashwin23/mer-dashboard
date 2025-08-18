"use client";
import React from "react";
import { Column } from "@ant-design/charts";

export default function RevenueBarChartComponent({ data }) {
  // const data = [
  //   { date: "2025-08-01", revenue: 12 },
  //   { date: "2025-08-02", revenue: 20 },
  //   { date: "2025-08-03", revenue: 8 },
  //   { date: "2025-08-04", revenue: 15 },
  //   { date: "2025-08-05", revenue: 25 },
  // ];

  const config = {
    data,
    xField: "date",
    yField: "sales",
    axis: {
      x: { labelFormatter: (i) => i.slice(0, 10), title: "Dates" },
      y: { tickCount: 15, title: "Revenue" },
    },

    columnWidthRatio: 1,
    color: "#36BC69",
    autoFit: true,
    height: 300,

    style: {
      radius: 20,
      maxWidth: 30,
      fill: "#36BC69",
    },
    tooltip: {
      items: [
        {
          name: "Total revenue",
          channel: "revenue",
          field: "sales",
        },
      ],
    },
  };

  return <Column {...config} />;
}
