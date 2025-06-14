"use client";

import React, { useState, useEffect } from "react";
import { Form, Input, Button, Popconfirm, message } from "antd";
import Link from "next/link";
import clientApi from "@/app/helpers/ClientApi";
import { handleApiError } from "@/app/helpers/ErrorHandling";

export default function PasswordChange() {
  const [form] = Form.useForm();
  const [isPasswordValid, setIsPasswordValid] = useState(false);
  const [loading, setLoading] = useState(false);

  const validatePassword = (password) =>
    password?.length >= 8 &&
    /[A-Z]/.test(password) &&
    /[^A-Za-z0-9]/.test(password);

  useEffect(() => {
    const { password, confirm } = form.getFieldsValue();
    setIsPasswordValid(
      validatePassword(password) && password === confirm && confirm?.length > 0
    );
  }, [form]);

  const handlePasswordChange = async (values) => {
    setLoading(true);
    try {
      const payload = {
        oldPassword: values.current,
        newPassword: values.password,
      };

      await clientApi.post("/merchant/reset-password", payload);
      message.success("Password changed successfully");
      form.resetFields();
      setIsPasswordValid(false);
    } catch (err) {
      handleApiError(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="password" className="pt-10">
      <h2 className="text-[24px] font-bold mb-2">Password</h2>
      <p className="text-[#808080] mb-6">
        Set a strong password to protect your account.
      </p>

      <Form
        form={form}
        layout="vertical"
        className="space-y-4 max-w-[30rem]"
        onValuesChange={() => {
          const { password, confirm } = form.getFieldsValue();
          setIsPasswordValid(
            validatePassword(password) &&
              password === confirm &&
              confirm?.length > 0
          );
        }}
        onFinish={handlePasswordChange}
      >
        <Form.Item
          label="Current Password"
          name="current"
          rules={[{ required: true, message: "Enter current password" }]}
        >
          <Input.Password
            className="h-[3.12rem] rounded-[12px]"
            placeholder="Enter Current Password"
          />
        </Form.Item>

        <Link
          href="/signup/verify"
          className="text-[#36BC69] text-left text-[16px] hover:underline hover:text-[#36BC69] rounded-sm"
        >
          Forgot Password?
        </Link>

        <Form.Item
          label="New Password"
          name="password"
          rules={[{ required: true, message: "Enter new password" }]}
        >
          <Input.Password
            className="h-[3.12rem] rounded-[12px]"
            placeholder="Enter New Password"
          />
        </Form.Item>

        <div className="text-[16px] text-[#999999] leading-6 ml-1">
          <p>Password must include:</p>
          <ul className="list-disc pl-4">
            <li>At least 8 characters</li>
            <li>One uppercase letter</li>
            <li>One special character</li>
          </ul>
        </div>

        <Form.Item
          label="Confirm Password"
          name="confirm"
          dependencies={["password"]}
          rules={[
            { required: true, message: "Please confirm your password" },
            ({ getFieldValue }) => ({
              validator(_, value) {
                return value === getFieldValue("password")
                  ? Promise.resolve()
                  : Promise.reject("Passwords do not match");
              },
            }),
          ]}
        >
          <Input.Password
            className="h-[3.12rem] rounded-[12px]"
            placeholder="Confirm Password"
          />
        </Form.Item>

        <Form.Item>
          <div className="justify-end flex items-center gap-4 mt-6">
            <Popconfirm
              title="Are you sure you want to discard changes?"
              onConfirm={() => form.resetFields()}
              okText="Yes"
              cancelText="No"
            >
              <div className="text-[16px] text-[#151515] bg-white h-[2.2rem] w-[8rem]">
                Discard changes
              </div>
            </Popconfirm>

            <Button
              loading={loading}
              htmlType="submit"
              className={`rounded-lg p-2 !w-[9rem] h-[2.1rem] hover:!bg-[#36BC69] hover:!text-white ${
                isPasswordValid
                  ? "bg-[#36BC69] text-white"
                  : "bg-[#B6B8B8] text-[#6B6E70]"
              }`}
              disabled={!isPasswordValid}
            >
              Change password
            </Button>
          </div>
        </Form.Item>
      </Form>
    </div>
  );
}
