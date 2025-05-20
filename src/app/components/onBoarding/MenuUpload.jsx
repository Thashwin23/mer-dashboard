"use client";
import React, { useEffect, useState } from "react";
import { Upload, message } from "antd";
import { InboxOutlined } from "@ant-design/icons";

const { Dragger } = Upload;

const MenuUpload = ({ restaurantData, setRestaurantData }) => {
  const [fileList, setFileList] = useState([]);

  // Sync fileList with restaurantData.menu on mount
  useEffect(() => {
    const initialFiles = (restaurantData.menu || []).map((file, index) => ({
      uid: `${index}`,
      name: `menu-${index}`,
      status: "done",
      url: file,
      preview: file,
    }));
    setFileList(initialFiles);
  }, [restaurantData.menu]);

  const handleChange = (info) => {
    const newFiles = info.fileList.map((file) => {
      if (file.originFileObj) {
        return {
          ...file,
          preview: URL.createObjectURL(file.originFileObj),
        };
      }
      return file;
    });
    setFileList(newFiles);

    // Update restaurantData.menu
    const updatedMenu = newFiles.map((file) =>
      file.originFileObj ? URL.createObjectURL(file.originFileObj) : file.url
    );
    setRestaurantData((prev) => ({
      ...prev,
      menu: updatedMenu,
    }));
  };

  const handleRemove = (file) => {
    const updated = fileList.filter((f) => f.uid !== file.uid);
    setFileList(updated);
    setRestaurantData((prev) => ({
      ...prev,
      menu: updated.map((f) => f.preview || f.url),
    }));
  };

  return (
    <div className="space-y-4">
      <Dragger
        accept="image/*"
        multiple
        beforeUpload={() => false}
        fileList={fileList}
        onChange={handleChange}
        onRemove={handleRemove}
        showUploadList={false}
        className="!p-6 !border-dashed !rounded-xl"
      >
        <p className="text-center text-gray-500">
          <InboxOutlined className="text-xl mb-2" />
          <div>
            Drag & drop or <span className="underline">choose a file</span>
          </div>
        </p>
      </Dragger>

      <div className="grid grid-cols-3 gap-4">
        {fileList.map((file) => (
          <div
            key={file.uid}
            className="relative w-full aspect-[3/4] bg-gray-100 rounded-xl overflow-hidden"
          >
            <img
              src={file.preview || file.url}
              alt="menu"
              className="object-cover w-full h-full"
            />
            <button
              onClick={() => handleRemove(file)}
              className="absolute top-1 left-1 bg-red-500 text-white rounded-full w-6 h-6 text-sm flex items-center justify-center"
            >
              −
            </button>
            <div className="absolute bottom-1 right-1 bg-white rounded-full w-5 h-5 flex items-center justify-center border">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-3 h-3 text-gray-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15.232 5.232l3.536 3.536M9 13h3l9-9a2.121 2.121 0 00-3-3l-9 9v3z"
                />
              </svg>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MenuUpload;
