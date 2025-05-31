"use client";

import React from "react";
import { Drawer } from "antd";
import url from "@/app/api/api";

const QRPosterDrawer = ({ open, onClose }) => {
  return (
    <Drawer
      className="overflow-hidden"
      title="QR Poster"
      placement="right"
      onClose={onClose}
      open={open}
      width="26%"
      bodyStyle={{ padding: 0 }}
    >
      <img
        className="w-full h-[92vh] object-contain  pb-4"
        src={`${url}dashboard/qrPosterPdf`}
        title="QR Poster"
      />
    </Drawer>
  );
};

export default QRPosterDrawer;
