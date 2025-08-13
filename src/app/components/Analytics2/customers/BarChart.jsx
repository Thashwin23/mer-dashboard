"use client";
import React from "react";
import { Column } from "@ant-design/charts";

export default function BarChartComponent() {
  const data = [
    { date: "2025-08-01", counts: 12 },
    { date: "2025-08-02", counts: 20 },
    { date: "2025-08-03", counts: 8 },
    { date: "2025-08-04", counts: 15 },
    { date: "2025-08-05", counts: 25 },
  ];

  const config = {
    data,
    xField: "date",
    yField: "counts",
    axis: {
      x: { labelFormatter: (i) => i.slice(0, 10), title: "Dates" },
      y: { tickCount: 15, title: "No of customers" },
    },

    columnWidthRatio: 2,
    color: "#36BC69",
    style: {
      maxWidth: 40, // fixed max width
    },
    xAxis: {
      title: { text: "Dates" },
      label: { autoHide: true, autoRotate: false },
    },
    yAxis: {
      title: { text: "Counts" },
    },
  };

  return <Column {...config} />;
}
