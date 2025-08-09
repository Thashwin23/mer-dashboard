"use client";

import React, { useState } from "react";
import { Form, Input, Popconfirm, message } from "antd";
import { Danger } from "iconsax-react";
import clientApi from "@/app/helpers/ClientApi";
import { handleApiError } from "@/app/helpers/ErrorHandling";

export default function AccountDeletion() {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    try {
      const values = await form.validateFields(); // validate before calling API
      setLoading(true);

      const response = await clientApi.post("/merchant/deleteAccount", {
        password: values.confirmPassword,
      });
      message.success(response?.data?.message);
    } catch (error) {
      handleApiError(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="delete-account" className="pt-10 max-w-[30rem] mb-8">
      <h2 className="text-[24px] font-bold text-[#e53434] mb-2">
        Delete Account
      </h2>
      <p className="text-[#ff962d] flex gap-2 text-[16px] font-medium mb-6">
        <Danger variant="Bold" color="#ff962d" />{" "}
        <span>
          Deleting your account is a permanent action. All your data will be
          lost and cannot be recovered.
        </span>
      </p>

      <Form
        form={form}
        layout="vertical"
        className="max-w-[30rem] space-y-4"
        onFinish={handleDelete}
      >
        <Form.Item
          label="Please enter your password to confirm"
          name="confirmPassword"
          rules={[{ required: true, message: "Password is required" }]}
        >
          <Input.Password
            className="h-[3.12rem] rounded-[12px]"
            placeholder="Enter Current Password"
          />
        </Form.Item>

        <div className="flex justify-end">
          <Popconfirm
            title="Are you sure?"
            description="This will permanently delete your account."
            okText="Yes, delete"
            cancelText="Cancel"
            onConfirm={handleDelete}
          >
            <div
              className="bg-red-500 p-2 text-white rounded-lg flex items-center justify-center w-[7rem] h-[2.1rem] cursor-pointer"
              style={{ opacity: loading ? 0.6 : 1 }}
            >
              {loading ? "Deleting..." : "Delete account"}
            </div>
          </Popconfirm>
        </div>
      </Form>
    </div>
  );
}
