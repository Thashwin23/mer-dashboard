"use client";

import url from "@/app/api/api";
import { handleApiError } from "@/app/helpers/ErrorHandling";
import { Drawer, Button } from "antd";
import { useCallback, useState } from "react";

const TableQRDrawer = ({ open, onClose, id }) => {
  console.log(id, "idd");
  const imageUrl = `${url}dashboard/qrMarketingPosterPdf/${id}`;
  const [loading, setLoading] = useState(false);

  const handleDownload = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch(imageUrl);
      if (!response.ok) throw new Error("Failed to fetch image");

      const blob = await response.blob();

      if (!blob.type.startsWith("image/")) {
        throw new Error("File is not an image");
      }

      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = `QRPoster.png`; // Or .png if that's the backend format
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(blobUrl);
    } catch (error) {
      handleApiError(error);
    } finally {
      setLoading(false);
    }
  }, [imageUrl, id]);

  return (
    <Drawer
      className="!overflow-hidden"
      title="QR Poster"
      placement="right"
      onClose={onClose}
      open={open}
      width="26%"
      bodyStyle={{ padding: 0 }}
      extra={
        <Button
          // style={{
          //   backgroundColor: "#151515",
          //   color: "#ffffff",
          //   border: "none",
          // }}
          type="primary"
          onClick={handleDownload}
          loading={loading}
          disabled={loading}
          className="font-medium"
        >
          Download
        </Button>
      }
    >
      <div className="w-full h-[92vh] flex items-center justify-center bg-white">
        <img
          className="max-w-full max-h-full object-contain"
          src={imageUrl}
          title="QR Poster"
          alt="QR Poster"
        />
      </div>
    </Drawer>
  );
};

export default TableQRDrawer;
