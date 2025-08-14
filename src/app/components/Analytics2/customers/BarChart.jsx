"use client";
import React from "react";
import { Column } from "@ant-design/charts";

export default function BarChartComponent() {
  const data = [
    { date: "2025-08-01", customers: 12 },
    { date: "2025-08-02", customers: 20 },
    { date: "2025-08-03", customers: 8 },
    { date: "2025-08-04", customers: 15 },
    { date: "2025-08-05", customers: 25 },
  ];

  const config = {
    data,
    xField: "date",
    yField: "customers",
    axis: {
      x: { labelFormatter: (i) => i.slice(0, 10), title: "Dates" },
      y: { tickCount: 15, title: "No of customers" },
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
          name: "No of Customers",
          channel: "customers",
          field: "customers",
        },
      ],
    },
  };

  return <Column {...config} />;
}
