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
    <div className="bg-[#ffffff] p-4 px-2 rounded-xl border flex items-center  gap-3">
      {/* Icon from public/assets/analytics/ */}
      <div className="w-12 h-12 flex-shrink-0">
        <img
          src={iconPath}
          alt={title}
          className="w-full h-full object-contain"
        />
      </div>

      {/* Text content */}
      <div className="flex flex-col gap-1">
        <div className="text-sm text-[#4A4A4A] font-normal">{title}</div>
        <p className="text-2xl font-bold text-gray-800">
          {valuePrefix}
          {value}
          {valueSuffix}
        </p>
        {description && (
          <div className="text-xs text-[#151515] font-medium">
            {description}
          </div>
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
