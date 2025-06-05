"use client";

import url from "@/app/api/api";
import { Drawer } from "antd";

const QRPosterDrawer = ({ open, onClose, id }) => {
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
        src={`${url}dashboard/qrPosterPdf/${id}`}
        title="QR Poster"
      />
    </Drawer>
  );
};

export default QRPosterDrawer;
