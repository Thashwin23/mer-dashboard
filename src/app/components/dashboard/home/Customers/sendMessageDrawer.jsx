"use client";
import React, { useState } from "react";
import { Drawer, Form, Input, Button, Upload, message } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import { uploadImages } from "@/app/helpers/UploadImages";
import { handleApiError } from "@/app/helpers/ErrorHandling";
import clientApi from "@/app/helpers/ClientApi";
import AIPoweredTemplates from "./AiTemplate";

const labelStyle = "font-medium text-[#121613] text-[16px]";
const inputStyle =
  "font-medium text-[#858585] text-[16px] border-[#e6e6e6] h-[2.5rem] rounded-lg";

const SendMessageDrawer = ({ visible, onClose, recipients }) => {
  const [formData, setFormData] = useState({
    title: "",
    message: "",
    imageFile: null,
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const setNullFields = () => {
    setFormData({});
  };

  const handleImageUpload = (info) => {
    if (info.file.status !== "removed") {
      handleChange("imageFile", info.file);
    } else {
      handleChange("imageFile", null);
    }
  };

  const handleSend = async () => {
    setLoading(true);
    try {
      const payload = {
        title: formData.title,
        message: formData.message,
        image:
          formData.imageUrl ||
          (typeof formData.imageFile === "string" ? formData.imageFile : null),
        recipients,
      };
      console.log(payload);
      await clientApi.post("/notifications/add", payload);
      message.success("Request to publish has been forwarded to the admin");
      onClose();
    } catch (error) {
      handleApiError(error);
    } finally {
      setLoading(false);
    }
  };

  const isTitleValid = formData.title?.trim().length >= 3;

  return (
    <Drawer
      title="Send Message"
      placement="right"
      width={600}
      onClose={() => {
        onClose();
        setNullFields();
      }}
      open={visible}
    >
      <AIPoweredTemplates
        onSelect={async (template) => {
          setFormData((prev) => ({
            ...prev,
            title: template?.title,
            message: template?.desc,
            imagePreview: template?.img, // show immediately
          }));

          try {
            setLoading(true);
            // Fetch the image and convert to File
            const res = await fetch(template.img);
            const blob = await res.blob();
            const file = new File([blob], "template-image.png", {
              type: blob.type,
            });

            // Upload
            const uploadedUrls = await uploadImages([file]);
            setFormData((prev) => ({
              ...prev,
              imageFile: file,
              imageUrl: uploadedUrls?.[0] || null,
            }));
          } finally {
            setLoading(false);
          }
        }}
      />
      <Form layout="vertical">
        {/* Title */}
        <Form.Item label={<span className={labelStyle}>Title</span>}>
          <Input
            placeholder="Enter title"
            className={inputStyle}
            value={formData.title}
            onChange={(e) => handleChange("title", e.target.value)}
          />
        </Form.Item>

        {/* Message */}
        <Form.Item label={<span className={labelStyle}>Message</span>}>
          <Input.TextArea
            rows={4}
            placeholder="Enter your message"
            className={`${inputStyle} !h-auto`}
            value={formData.message}
            onChange={(e) => {
              const value = e.target.value;
              if (value.length <= 150) {
                handleChange("message", value);
              }
            }}
          />
          <div className="text-xs text-gray-500 mt-1">
            {formData.message?.length || 0}/150 characters
          </div>
        </Form.Item>

        {/* Image Upload */}
        <Form.Item label={<span className={labelStyle}>Image</span>}>
          <div className="flex flex-col items-start justify-start">
            <Upload
              beforeUpload={() => false} // prevent auto upload
              maxCount={1}
              showUploadList={false}
              onChange={async (info) => {
                const file = info.file.originFileObj;
                if (!file) return;

                // Local preview
                const previewUrl = URL.createObjectURL(file);

                setFormData((prev) => ({
                  ...prev,
                  imagePreview: previewUrl,
                  imageFile: file, // store raw file for now
                }));

                // Upload immediately
                setLoading(true);
                try {
                  const uploadedUrls = await uploadImages([file]);
                  setFormData((prev) => ({
                    ...prev,
                    imageUrl: uploadedUrls?.[0] || null, // store uploaded URL
                  }));
                } finally {
                  setLoading(false);
                }
              }}
            >
              <Button icon={<UploadOutlined />}>Click to Upload</Button>
            </Upload>

            {/* Show preview if available */}
            {formData?.imagePreview && (
              <img
                src={formData.imagePreview}
                alt="Preview"
                className="mt-2 w-32 h-32 object-cover rounded-md border"
              />
            )}
          </div>
        </Form.Item>

        {/* Recipients */}
        {/* <Form.Item label={<span className={labelStyle}>Recipients</span>}>
          <div className="text-sm text-[#121613] font-medium bg-[#f5f5f5] p-2 rounded">
            {recipients && recipients.length > 0
              ? recipients.join(", ")
              : "No recipients selected"}
          </div>
        </Form.Item> */}

        {/* Actions */}
        <div className="flex justify-end gap-2 mt-6">
          <Button
            type="primary"
            size="large"
            onClick={handleSend}
            loading={loading}
            className="w-[10rem]"
            disabled={!isTitleValid}
          >
            Send for Approval
          </Button>
        </div>
      </Form>
    </Drawer>
  );
};

export default SendMessageDrawer;
