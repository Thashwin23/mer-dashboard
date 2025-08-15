"use client";
import React, { useState } from "react";
import { Switch, Tooltip, message } from "antd";
import { Scanning } from "iconsax-reactjs";
import QRPosterDrawer from "./QrCodeDrawer";
import { handleApiError } from "@/app/helpers/ErrorHandling";
import clientApi from "@/app/helpers/ClientApi";

const CounterStatusCard = ({ data }) => {
  const [isActive, setIsActive] = useState(data?.counterActive ?? true);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  console.log(data, "asasas")
  const toggleCounter = async () => {
    try {
      setLoading(true);
      const res = await clientApi.patch(`dashboard/toggleCounter`, {
        id: data?.counterId,
      });
      setIsActive((prev) => !prev);
     window.location.reload();
      message.success(res?.data?.message);
    } catch (err) {
      handleApiError(err);
    } finally {
      setLoading(false);
    }
  };

  const showDrawer = () => setOpen(true);
  const onClose = () => setOpen(false);

  return (
    <div
      className={`flex ${
        isActive ? " bg-[#a5eec1]" : " bg-red-100"
      } sticky justify-between items-center px-12 bg-[#e4e4e4] h-[3.8rem] p-4 w-full top-16 z-50`}
    >
      <div>
        <h3 className="text-[16px] font-semibold text-black mb-0">
          {data?.name}
        </h3>
        <p className="text-sm text-gray-500 mt-[-2px]">{data?.address}</p>
      </div>

      <div className="flex items-center gap-3 h-[38px]">
        <div
          onClick={toggleCounter}
          className={`flex items-center gap-2 ${
            isActive
              ? "text-green-500 bg-[#D8EFE1]"
              : "text-[#fa703e] bg-red-50"
          } px-3 py-1.5 rounded-[10px] font-medium text-sm cursor-pointer`}
        >
          <span>{isActive ? "Counter Active" : "Counter Inactive"}</span>
          <Switch size="small" checked={isActive} loading={loading} />
        </div>
        <Tooltip title="QR Code">
          <div
            className="bg-[#ffff] flex items-center justify-center p-2 rounded-[10px] w-[38px] h-[38px] cursor-pointer transition"
            onClick={showDrawer}
          >
            <Scanning size={24} color="#22c55e" variant="Bulk" />
          </div>
        </Tooltip>

        <QRPosterDrawer open={open} onClose={onClose} id={data?.counterId} />
      </div>
    </div>
  );
};

export default CounterStatusCard;
