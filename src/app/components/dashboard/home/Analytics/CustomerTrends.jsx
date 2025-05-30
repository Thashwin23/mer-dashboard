"use client";
import ChangeIndicator from "@/app/helpers/ChangeIndicators";

export default function CustomerTrends({ data }) {
  const trends = [
    {
      label: "Weekdays",
      value: data?.weekdayClaims ?? 0,
      change: null,
      bg: "bg-red-50",
      color: "text-red-500",
    },
    {
      label: "Weekends",
      value: data?.weekendClaims ?? 0,
      change: null,
      bg: "bg-green-50",
      color: "text-green-600",
    },
  ];

  return (
    <div className="flex gap-4">
      {trends.map((trend, index) => (
        <div
          key={index}
          className={`p-4 bg-white rounded-2xl h-[7.82rem] mb-4 shadow-sm w-[18.8rem]`}
        >
          <div className="flex  items-center justify-between">
            <div className="text-[#838383] font-medium text-[1rem] mb-2">
              {trend.label}
            </div>
            <ChangeIndicator change={trend.change} />
          </div>
          <div className="text-[2.5rem] font-bold text-[#242424]">
            {trend.value}
          </div>
        </div>
      ))}
    </div>
  );
}
