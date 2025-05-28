"use client";
import { Line } from "@ant-design/charts";

const AnalyticsChart = ({ data = [] }) => {
  const config = {
    data,
    xField: "date",
    yField: "value",
    point: { size: 5, shape: "diamond" },
    tooltip: { showMarkers: true },
    smooth: true,
    area: {},
  };

  return (
    <div>
      <Line {...config} />
    </div>
  );
};

export default AnalyticsChart;
