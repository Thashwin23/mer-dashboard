"use client";
import { Line } from "@ant-design/plots";

const data = [
  { date: "3. 12. 2025", value: 200 },
  { date: "5. 12. 2025", value: 300 },
  { date: "10. 12. 2025", value: 220 },
  { date: "13. 12. 2025", value: 270 },
  { date: "18. 12. 2025", value: 320 },
  { date: "23. 12. 2025", value: 250 },
  { date: "25. 12. 2025", value: 350 },
  { date: "28. 12. 2025", value: 300 },
];

const config = {
  data,
  xField: "date",
  yField: "value",
  smooth: true,

  // Fake gradient line using a single color and shadow
  color: "#C2F3C9", // Base color (matches start of gradient)
  lineStyle: {
    stroke: "#C2F3C9", // Start of line gradient
    lineWidth: 3,
    shadowColor: "#B5EBC0",
    shadowBlur: 8,
    shadowOffsetY: 4,
  },

  // Area under the line with a light gradient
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
    customContent: (title, items) => {
      const value = items?.[0]?.value || 0;
      return `<div style="padding: 4px 8px;">
        <div style="font-size: 12px; color: #333;">${title}</div>
        <div style="font-weight: bold; font-size: 14px;">$${value.toFixed(
          2
        )}</div>
      </div>`;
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

  yAxis: false, // disables y-axis completely

  height: 250,
  padding: [20, 20, 40, 20],
};

export default function ChartComponent() {
  return <Line {...config} />;
}
