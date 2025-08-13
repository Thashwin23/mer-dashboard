"use client";
import React from "react";
import { Typography } from "antd";

const { Text } = Typography;

const KpiCards = ({ data }) => {
  const KpiCard = ({
    title,
    value,
    iconPath,
    description,
    valuePrefix = "",
    valueSuffix = "",
  }) => (
    <div className="bg-[#ffffff] p-6 rounded-xl border  flex items-center space-x-4">
      {/* Icon from public/assets/analytics/ */}
      <div className="w-12 h-12 flex-shrink-0">
        <img
          src={iconPath}
          alt={title}
          className="w-full h-full object-contain"
        />
      </div>

      {/* Text content */}
      <div className="flex flex-col">
        <Text type="secondary" className="text-sm">
          {title}
        </Text>
        <p className="text-2xl font-bold text-gray-800">
          {valuePrefix}
          {value}
          {valueSuffix}
        </p>
        {description && (
          <Text type="secondary" className="text-sm">
            {description}
          </Text>
        )}
      </div>
    </div>
  );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {data.map((item, index) => (
        <KpiCard key={index} {...item} />
      ))}
    </div>
  );
};

export default KpiCards;
