"use client";
import React, { useState } from "react";
import { Switch } from "antd";
import { Scanning } from "iconsax-reactjs"; // You can change this icon if needed

const CounterStatusCard = () => {
  const [isActive, setIsActive] = useState(true);

  return (
    <div className="flex sticky justify-between items-center px-12 bg-[#e4e4e4] h-[3.8rem] p-4  w-full">
      {/* Left Section: Title & Location */}
      <div>
        <h3 className="text-[16px] font-semibold text-black mb-0">
          Velvet & Saffron
        </h3>
        <p className="text-sm text-gray-500 mt-[-2px]">Ontario, Canada</p>
      </div>

      {/* Right Section: Switch and QR */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 bg-green-50 text-green-600 px-3 py-1.5 rounded-full font-medium text-sm">
          <span>Counter Active</span>
          <Switch
            size="small"
            checked={isActive}
            onChange={() => setIsActive(!isActive)}
            className="bg-green-500"
          />
        </div>

        <div className="bg-[#f0f0f0] p-2 rounded-full cursor-pointer hover:bg-gray-200 transition">
          <Scanning size={20} color="#22c55e" variant="Bulk" />
        </div>
      </div>
    </div>
  );
};

export default CounterStatusCard;
