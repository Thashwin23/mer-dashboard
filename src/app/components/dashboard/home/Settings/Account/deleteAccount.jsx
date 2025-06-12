"use client";

import React from "react";
import { Form, Input, Button, Popconfirm } from "antd";

export default function AccountDeletion() {
  const [form] = Form.useForm();

  const handleDelete = () => {
    form.validateFields().then(() => {
      console.log("Account deletion confirmed");
    });
  };

  return (
    <div id="delete-account" className="pt-10">
      <h2 className="text-[24px] font-bold text-red-500 mb-2">
        Delete Account
      </h2>
      <p className="text-red-400 text-sm mb-6">
        ⚠ Deleting your account is permanent. This action cannot be undone.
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

        <Form.Item>
          <Popconfirm
            title="Are you sure?"
            description="This will permanently delete your account."
            okText="Yes, delete"
            cancelText="Cancel"
            onConfirm={handleDelete}
          >
            <Button
              danger
              className="bg-red-500 text-white rounded-[16px] w-full h-[3.375rem]"
            >
              Delete account
            </Button>
          </Popconfirm>
        </Form.Item>
      </Form>
    </div>
  );
}
