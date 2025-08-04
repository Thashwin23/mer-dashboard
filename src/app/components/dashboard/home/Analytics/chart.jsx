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

const DemoBarChart = ({ data }) => {
  // Transform data
  const Data = Array.isArray(data)
    ? data.map((entry) => {
        const [day, value] = Object.entries(entry)[0];
        return { day, value };
      })
    : [];

  console.log(data, "graph");
  // If data is missing or empty
  const isEmpty =
    !data ||
    Data.length === 0 ||
    Data.every((item) => Number(item.value) === 0);

  console.log(isEmpty, "Data: ");

  return (
    <>
      {isEmpty ? (
        <div className="text-gray-400 flex justify-center h-full items-center text-sm">
          Insufficient data to display graph.
        </div>
      ) : (
        <div className="w-full h-[300px] flex items-center justify-center bg-white rounded-lg border border-gray-200">
          <ResponsiveContainer width="100%">
            <BarChart data={Data} margin={{ top: 20, right: 30, left: 0 }}>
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
        </div>
      )}
    </>
  );
};

export default DemoBarChart;
