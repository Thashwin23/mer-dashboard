"use client";
import React from "react";
import {
  AreaChart,
  Area,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Label,
} from "recharts";

export default function ChartComponent({
  data,
  metric = "totalOrderValue",
  leftValue,
}) {
  const chartData =
    data?.map((item) => ({
      date: item.date,
      value: typeof item[metric] === "number" ? item[metric] : 0,
    })) || [];

  const isEmpty = !chartData.length || chartData.every((d) => d.value === 0);

  if (isEmpty) {
    return (
      <div className="flex items-center justify-center h-[250px] text-gray-400 shadow-sm rounded-md">
        Insufficient data to display graph
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={250}>
      <AreaChart
        data={chartData}
        margin={{ top: 40, right: 20, bottom: 30, left: 40 }}
      >
        <defs>
          <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="30%" stopColor="#9AEEA6" stopOpacity={1} />
            <stop offset="90%" stopColor="#ffffff" stopOpacity={0.8} />
          </linearGradient>
        </defs>

        {/* X Axis with label */}
        <XAxis
          dataKey="date"
          stroke="#8c8c8c"
          tickLine={false}
          axisLine={false}
          tick={{ fontSize: 12, fill: "#818181" }}
          padding={{ left: 20, right: 15 }}
          scale="point"
        >
          <Label value="Dates" offset={-20} position="insideBottom" />
        </XAxis>

        {/* Y Axis with label */}
        <YAxis
          stroke="#8c8c8c"
          tick={{ fontSize: 12, fill: "#818181" }}
          tickLine={false}
          axisLine={false}
        >
          <Label
            value="Counts"
            angle={-90}
            position="insideLeft"
            style={{ textAnchor: "middle" }}
          />
        </YAxis>

        <Area
          type="monotone"
          dataKey="value"
          stroke="#9AEEA6"
          fill="url(#colorGradient)"
          strokeWidth={2}
          isAnimationActive={true}
          animationDuration={800}
          animationEasing="ease-in-out"
        />

        <Line
          type="monotone"
          dataKey="value"
          dot={{
            r: 6,
            fill: "#36BC69",
            stroke: "#ffffff",
            strokeWidth: 1,
          }}
          isAnimationActive={true}
          animationDuration={800}
          animationEasing="ease-in-out"
        />

        {/* Left value label inside chart */}
        <text
          x={50}
          y={20}
          textAnchor="start"
          fontSize={14}
          fill="#000"
          fontWeight="bold"
        >
          {leftValue}
        </text>

        <Tooltip
          cursor={{ stroke: "#9AEEA6", strokeWidth: 1 }}
          content={({ active, payload, label }) => {
            if (active && payload && payload.length) {
              return (
                <div
                  style={{
                    backgroundColor: "#fff",
                    border: "1px solid #e0e0e0",
                    borderRadius: "8px",
                    padding: "8px 12px",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                  }}
                >
                  <div style={{ fontSize: 12, color: "#888" }}>{label}</div>
                  <div style={{ fontWeight: "bold", color: "#000" }}>
                    {metric === "redeemedOffers"
                      ? payload[0].value
                      : `$${payload[0].value?.toFixed(2)}`}
                  </div>
                </div>
              );
            }
            return null;
          }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
