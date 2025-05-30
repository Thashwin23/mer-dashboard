"use client";

import { useEffect, useState } from "react";
import { People, Star, Eye, FingerScan, Star1 } from "iconsax-react";
import ChangeIndicator from "@/app/helpers/ChangeIndicators";
import { StarSlash } from "iconsax-reactjs";

const initialStats = [
  {
    key: "customers",
    label: "Customers",
    value: 0,
    change: "0%",
    icon: <People size={24} variant="Bold" color="#358e94" />,
    bg: "bg-[#e4f2f3]",
  },
  {
    key: "stars",
    label: "Star reviews",
    value: 0,
    change: "0%",
    icon: <StarSlash size={24} color="#77ae64" variant="Bold" />,
    bg: "bg-[#e7f3e3]",
  },
  {
    key: "views",
    label: "Views",
    value: 0,
    change: "0%",
    icon: <Eye size={24} color="#69b0e3" variant="Bold" />,
    bg: "bg-[#e8eff4]",
  },
  {
    key: "clicks",
    label: "Clicks",
    value: 0,
    change: "0%",
    icon: <FingerScan size={24} color="#5eb9cc" variant="Bold" />,
    bg: "bg-[#e8f2f4]",
  },
];
3;

export default function RestaurantSummary({ data }) {
  console.log(data, "data");
  const [stats, setStats] = useState(initialStats);

  useEffect(() => {
    // Simulated API call
    const fetchStats = async () => {
      const response = {
        customers: { value: data?.customers, change: "20.6%" },
        stars: { value: data?.totalStarReviews, change: "12.3%" },
        views: { value: data?.totalViews, change: "15.1%" },
        clicks: { value: data?.totalClicks, change: "9.8%" },
      };

      const updated = stats.map((item) => ({
        ...item,
        value: response[item.key]?.value ?? item.value,
        change: response[item.key]?.change ?? item.change,
      }));

      setStats(updated);
    };

    fetchStats();
  }, []);

  return (
    <div>
      <div className="grid grid-cols-2 gap-4">
        {stats.map((item, index) => (
          <div
            key={index}
            className={`px-4 pb-5 pt-3 rounded-2xl ${item.bg} shadow-sm h-[9.25rem] flex flex-col justify-between`}
          >
            <div className="flex  items-center justify-between ">
              <div className="bg-white p-3 rounded-xl">{item.icon}</div>
              <ChangeIndicator change={item.change} />
            </div>
            <div className="mt-4 flex flex-col items-start justify-end">
              <div className="text-[#838383] font-medium text-[16px] ">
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
