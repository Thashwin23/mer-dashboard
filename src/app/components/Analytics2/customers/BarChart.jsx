"use client";
import React from "react";
import { Column } from "@ant-design/charts";


export default function BarChartComponent({data}) {
  // const data = [
  //   { date: "2025-08-01", customers: 25 },
  //    { date: "2025-08-02", customers: 12 },
  //   { date: "2025-08-03", customers: 20 },
  //   { date: "2025-08-04", customers: 8 },
  //   { date: "2025-08-05", customers: 15 },
  //   { date: "2025-08-07", customers: 25 },
  //    { date: "2025-08-07", customers: 12 },
  //   { date: "2025-08-08", customers: 20 },
  //   { date: "2025-08-08", customers: 8 },
  //   { date: "2025-08-09", customers: 15 },
  //   { date: "2025-08-10", customers: 25 },
  //    { date: "2025-08-11", customers: 12 },
  //   { date: "2025-08-12", customers: 20 },
  //   { date: "2025-08-13", customers: 8 },
  //   { date: "2025-08-14", customers: 15 },
  //   { date: "2025-08-15", customers: 25 },
  //    { date: "2025-08-16", customers: 12 },
  //   { date: "2025-08-17", customers: 20 },
  //   { date: "2025-08-18", customers: 8 },
  //   { date: "2025-08-19", customers: 15 },
  //   { date: "2025-08-20", customers: 25 },
  //    { date: "2025-08-21", customers: 12 },
  //   { date: "2025-08-22", customers: 20 },
  //   { date: "2025-08-23", customers: 8 },
  //   { date: "2025-08-24", customers: 15 },
  //   { date: "2025-08-25", customers: 25 },
  //   { date: "2025-08-26", customers: 12 },
  //   { date: "2025-08-27", customers: 20 },
  //   { date: "2025-08-28", customers: 8 },
  //   { date: "2025-08-29", customers: 15 },
  // ];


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
    autoFit: true,
    height: 300,

    style: {
      radius: 20,
      maxWidth: 20,
      fill: "#36BC69",

    xAxis: {
      title: { text: "Dates" },
      label: { autoHide: true, autoRotate: false },

    },
    tooltip: {
      items: [
        {
          name: "Customers",
          channel: "customers",
          field: "customers",
        },
      ],
    },
  };

  return <Column {...config} />;
}
