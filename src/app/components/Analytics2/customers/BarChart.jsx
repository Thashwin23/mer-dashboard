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
    { date: "2025-08-06", counts: 12 },
    { date: "2025-08-07", counts: 20 },
    { date: "2025-08-08", counts: 8 },
    { date: "2025-08-09", counts: 15 },
    { date: "2025-08-10", counts: 25 },
    { date: "2025-08-11", counts: 12 },
    { date: "2025-08-12", counts: 20 },
    { date: "2025-08-13", counts: 8 },
    { date: "2025-08-14", counts: 15 },
    { date: "2025-08-15", counts: 25 },
    { date: "2025-08-16", counts: 12 },
    { date: "2025-08-17", counts: 20 },
    { date: "2025-08-18", counts: 8 },
    { date: "2025-08-19", counts: 15 },
    { date: "2025-08-20", counts: 25 },
    { date: "2025-08-21", counts: 12 },
    { date: "2025-08-22", counts: 20 },
    { date: "2025-08-23", counts: 8 },
    { date: "2025-08-24", counts: 15 },
    { date: "2025-08-25", counts: 25 },
    { date: "2025-08-26", counts: 12 },
    { date: "2025-08-27", counts: 20 },
    { date: "2025-08-28", counts: 8 },
    { date: "2025-08-29", counts: 15 },
    { date: "2025-08-30", counts: 8 },
    { date: "2025-08-31", counts: 15 },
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
    color: "#2c2c2c",
    style: {
      maxWidth: 20, // fixed max width
      radius:20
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
