"use client";
import React, { useState } from "react";
import { Switch } from "antd";
import { Scanning } from "iconsax-reactjs"; // You can change this icon if needed
import QRPosterDrawer from "./QrCodeDrawer";

const CounterStatusCard = ({ data }) => {
  const [isActive, setIsActive] = useState(true);
  const [open, setOpen] = useState(false);

  const showDrawer = () => {
    setOpen(true);
  };

  const onClose = () => {
    setOpen(false);
  };

  return (
    <div className="flex sticky justify-between items-center px-12 bg-[#e4e4e4] h-[3.8rem] p-4  w-full">
      {/* Left Section: Title & Location */}
      <div>
        <h3 className="text-[16px] font-semibold text-black mb-0">
          {data?.name}
        </h3>
        <p className="text-sm text-gray-500 mt-[-2px]">{data?.address}</p>
      </div>

      {/* Right Section: Switch and QR */}
      <div className="flex items-center gap-3 h-[38px]">
        <div
          className={`flex items-center gap-2 ${
            isActive
              ? "text-green-500 bg-[#D8EFE1]"
              : "text-[#f5a756] bg-[#f0e4d5]"
          } px-3 py-1.5 rounded-[10px] font-medium text-sm`}
        >
          <span>{isActive ? "Counter Active" : "Counter Inactive"}</span>
          <Switch
            size="small"
            checked={isActive}
            onChange={() => setIsActive(!isActive)}
            className={isActive ? "bg-green-500" : "bg-orange-400"}
          />
        </div>
        <div
          className="bg-[#e3e3e3]  p-2 pr-3 rounded-[10px] w-[38px] h-[38px] cursor-pointer transition hover:bg-white"
          onClick={showDrawer}
        >
          <Scanning size={24} color="#22c55e" variant="Bulk" />
        </div>
        <QRPosterDrawer open={open} onClose={onClose} />
      </div>
    </div>
  );
};

export default CounterStatusCard;
