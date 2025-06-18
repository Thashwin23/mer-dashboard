"use client";
import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const DemoBarChart = () => {
  const rawData = [
    { Mon: 18 },
    { Tue: 9 },
    { Wed: 14 },
    { Thu: 22 },
    { Fri: 7 },
    { Sat: 16 },
    { Sun: 12 },
  ];

  const data = rawData.map((entry) => {
    const [day, value] = Object.entries(entry)[0];
    return { day, value };
  });

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart
        data={data}
        margin={{ top: 20, right: 30, left: 0, bottom: 20 }}
      >
        <defs>
          <linearGradient id="greenGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#36BC69" />
            <stop offset="90%" stopColor="#A8E6A3" />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis
          dataKey="day"
          tick={{ fontSize: 12, fill: "#666" }}
          axisLine={{ stroke: "#ccc" }}
          tickLine={false}
        />
        <YAxis
          tick={{ fontSize: 12, fill: "#666" }}
          axisLine={{ stroke: "#ccc" }}
          tickLine={false}
        />
        <Tooltip
          content={({ payload, active }) =>
            active && payload && payload.length ? (
              <div
                style={{
                  background: "#fff",
                  border: "1px solid #ccc",
                  padding: "6px 10px",
                  fontSize: 13,
                  color: "#000",
                }}
              >
                {payload[0].value}
              </div>
            ) : null
          }
        />
        <Bar
          dataKey="value"
          fill="url(#greenGradient)"
          activeBar={{ fill: "url(#greenGradient)" }}
          barSize={24}
          radius={[6, 6, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default DemoBarChart;
