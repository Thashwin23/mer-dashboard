import React from "react";
import { Typography } from "antd";

const { Text } = Typography;

const StatCard = ({ item }) => {
  return (
    <div
      className="flex flex-col items-start p-3 px-[1rem] rounded-[1rem] shadow-sm"
      style={{ backgroundColor: item.bgColor, width: "20rem" }}
    >
      <div className="w-full flex justify-between items-start">
        <Text className="text-gray-600 font-medium text-[1rem]">
          {item.title}
        </Text>
      </div>

      <div className={`${item.valueColor} text-[2rem] font-bold m-0`}>
        {item.showPercent ? `${item.value}%` : item.value}
      </div>
    </div>
  );
};

const NotificationOverview = ({ data }) => {
  const stats = [
    {
      title: "Total Notifications",
      value: data?.count ?? 0,
      bgColor: "#eaf4e7",
      valueColor: "text-[#36BC69]",
    },
    {
      title: "Published Percentage",
      value: data?.publishedPerc ?? 0,
      bgColor: "#f3f3f3",
      valueColor: "text-[#36BC69]",
      showPercent: true, // will add "%" automatically
    },
    {
      title: "Users Reached",
      value: data?.usersReached ?? 0,
      bgColor: "#E8EFF4",
      valueColor: "text-[#333]",
    },
  ];

  return (
    <div className="flex flex-wrap gap-[2rem] mt-[1rem]">
      {stats.map((item, idx) => (
        <StatCard key={idx} item={item} />
      ))}
    </div>
  );
};

export default NotificationOverview;
