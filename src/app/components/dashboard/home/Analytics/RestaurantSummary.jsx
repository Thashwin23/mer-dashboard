"use client";

import { useEffect, useState } from "react";
import { People, Eye, FingerScan } from "iconsax-react";
import { StarSlash } from "iconsax-reactjs";
import ChangeIndicator from "@/app/helpers/ChangeIndicators";

const defaultStats = [
  {
    key: "customers",
    label: "Customers",
    icon: <People size={24} variant="Bold" color="#358e94" />,
    bg: "bg-[#e4f2f3]",
  },
  {
    key: "stars",
    label: "Star reviews",
    icon: <StarSlash size={24} color="#77ae64" variant="Bold" />,
    bg: "bg-[#e7f3e3]",
  },
  {
    key: "views",
    label: "Views",
    icon: <Eye size={24} color="#69b0e3" variant="Bold" />,
    bg: "bg-[#e8eff4]",
  },
  {
    key: "clicks",
    label: "Clicks",
    icon: <FingerScan size={24} color="#5eb9cc" variant="Bold" />,
    bg: "bg-[#e8f2f4]",
  },
];

export default function RestaurantSummary({ data }) {
  const [stats, setStats] = useState(
    defaultStats.map((item) => ({
      ...item,
      value: 0,
      change: "0",
    }))
  );

  useEffect(() => {
    if (!data) return;

    const updates = {
      customers: {
        value: data?.customers?.totalCustomers ?? 0,
        change: data?.customers?.totalCustomersChange ?? "0",
      },
      stars: {
        value: data?.totalStarReviews?.totalStarReviews ?? 0,
        change: data?.totalStarReviews?.totalStarsChange ?? "0",
      },
      views: {
        value: data?.totalViews ?? 0,
        change: data?.totalViews ?? "0",
      },
      clicks: {
        value: data?.totalClicks ?? 0,
        change: data?.totalClicks ?? "0",
      },
    };

    const updatedStats = defaultStats.map((item) => ({
      ...item,
      value: updates[item.key].value,
      change: updates[item.key].change,
    }));

    setStats(updatedStats);
  }, [data]);

  return (
    <div>
      <div className="grid grid-cols-2 gap-4">
        {stats.map((item, index) => (
          <div
            key={index}
            className={`px-4 pb-5 pt-3 rounded-2xl ${item.bg} shadow-sm h-[9.25rem] flex flex-col justify-between`}
          >
            <div className="flex items-center justify-between">
              <div className="bg-white p-3 rounded-xl">{item.icon}</div>
              <ChangeIndicator change={item.change} />
            </div>
            <div className="mt-4 flex flex-col items-start justify-end">
              <div className="text-[#838383] font-medium text-[16px]">
                {item.label}
              </div>
              <div className="text-[2rem] text-[#242424] font-bold">
                {item.value}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
