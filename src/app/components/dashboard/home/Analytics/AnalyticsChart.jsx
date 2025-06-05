"use client";
import { Line } from "@ant-design/plots";

export default function ChartComponent({ data, metric = "totalOrderValue" }) {
  const chartData = data?.map((item) => ({
    date: item.date,
    value: item[metric] || 0,
  }));

  const config = {
    data: chartData,
    xField: "date",
    yField: "value",
    smooth: true,
    color: "#C2F3C9",
    lineStyle: {
      stroke: "#C2F3C9",
      lineWidth: 3,
      shadowColor: "#B5EBC0",
      shadowBlur: 8,
      shadowOffsetY: 4,
    },
    area: {
      style: {
        fill: "l(90) 0:#C2F3C9 1:#F9F9F9",
        fillOpacity: 1,
      },
    },
    point: {
      size: 4,
      shape: "circle",
      style: {
        fill: "#ffffff",
        stroke: "#2ECE7E",
        lineWidth: 2,
      },
    },
    tooltip: {
      showMarkers: true,
      customContent: (title, items = []) => {
        const item = items[0];
        const value = item?.value;

        return `
      <div class="p-2">
        <div class="text-xs text-[#333]">${title}</div>
        <div class="font-bold text-sm">
          ₹${typeof value === "number" ? value.toFixed(2) : "N/A"}
        </div>
      </div>
    `;
      },
    },

    xAxis: {
      label: {
        style: {
          fill: "#8c8c8c",
        },
      },
      line: null,
      tickLine: null,
    },
    yAxis: false,
    height: 250,
    padding: [20, 20, 40, 20],
  };

  return <Line {...config} />;
}
