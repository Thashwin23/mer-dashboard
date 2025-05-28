"use client";

export default function CustomerTrends() {
  const trends = [
    {
      label: "Weekdays",
      value: 379,
      change: "-2.6%",
      bg: "bg-red-50",
      color: "text-red-500",
    },
    {
      label: "Weekends",
      value: 479,
      change: "20.6%",
      bg: "bg-green-50",
      color: "text-green-600",
    },
  ];

  return (
    <div className="mt-6">
      <h2 className="text-lg font-semibold mb-4">Customer trends</h2>
      <div className="flex gap-1">
        {trends.map((trend, index) => (
          <div
            key={index}
            className={`p-4 rounded-xl ${trend.bg} shadow-sm w-[14rem]`}
          >
            <div className="text-gray-600 mb-2">{trend.label}</div>
            <div className="text-2xl font-semibold">{trend.value}</div>
            <div className={`text-sm font-medium mt-1 ${trend.color}`}>
              {trend.change}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
