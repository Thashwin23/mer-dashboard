"use client";
import React, { useState } from "react";
import { Button, Switch } from "antd";
import { Pause, Scanning } from "iconsax-reactjs"; // You can change this icon if needed
import CreateOfferDrawer from "./CreateOfferDrawer";

const OffersHeader = () => {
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
        <h3 className="text-[16px] font-semibold text-black mb-0">4</h3>
        <p className="text-sm text-gray-500 mt-[-2px]">Ongoing Offers</p>
      </div>

      {/* Right Section: Switch and QR */}
      <div className="flex items-center gap-3 h-[2rem]">
        <div className=" flex gap-2 p-2 pr-3 rounded-[10px]  cursor-pointer transition bg-white">
          <Pause size={24} color="#8F8F8F" variant="Bulk" className="" />
          <span className="text-black font-medium text-[14px]">Pause All</span>
        </div>

        <div className="h-[2rem]">
          <Button onClick={showDrawer} type="primary">
            Create Offer
          </Button>
        </div>

        <CreateOfferDrawer open={open} onClose={onClose} />
      </div>
    </div>
  );
};

export default OffersHeader;
