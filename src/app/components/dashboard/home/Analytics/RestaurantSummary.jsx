"use client";

import { People, Star, Eye, FingerScan } from "iconsax-react";

const stats = [
  {
    label: "Customers",
    value: 122,
    change: "20.6%",
    icon: <People size={24} color="#3b82f6" />,
    bg: "bg-blue-50",
  },
  {
    label: "Star reviews",
    value: 4.2,
    change: "20.6%",
    icon: <Star size={24} color="#22c55e" />,
    bg: "bg-green-50",
  },
  {
    label: "Views",
    value: 1279,
    change: "20.6%",
    icon: <Eye size={24} color="#3b82f6" />,
    bg: "bg-blue-50",
  },
  {
    label: "Clicks",
    value: 1279,
    change: "20.6%",
    icon: <FingerScan size={24} color="#3b82f6" />,
    bg: "bg-blue-50",
  },
];

export default function RestaurantSummary() {
  return (
    <div>
      <h2 className="text-lg font-semibold mb-4">Restaurant summary</h2>
      <div className="grid grid-cols-2 gap-4">
        {stats.map((item, index) => (
          <div
            key={index}
            className={`p-4 rounded-xl ${item.bg} shadow-sm flex flex-col justify-between`}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="text-gray-600">{item.label}</div>
              <div className="text-xs text-green-600 bg-green-100 px-2 py-1 rounded-full">
                {item.change}
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-semibold">{item.value}</div>
              {item.icon}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
