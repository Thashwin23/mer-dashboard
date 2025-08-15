"use client";
import React from "react";
import { Column } from "@ant-design/charts";


export default function BarChartComponent({data}) {
  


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
    },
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
