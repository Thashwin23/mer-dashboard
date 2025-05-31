"use client";

import React, { useState, useEffect } from "react";
import { Form, Input, Button, message } from "antd";
import clientApi from "@/app/helpers/ClientApi";
import { handleApiError } from "@/app/helpers/ErrorHandling";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import { useGeneralContext } from "@/app/context/GeneralContextProvider";

const CreatePasswordPage = () => {
  const { userId } = useGeneralContext();
  const [form] = Form.useForm();
  const [isValid, setIsValid] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  // Password validation rules
  const validatePassword = (password) => {
    return (
      password?.length >= 8 &&
      /[A-Z]/.test(password) &&
      /[^A-Za-z0-9]/.test(password)
    );
  };

  useEffect(() => {
    const { password, confirm } = form.getFieldsValue();
    setIsValid(
      validatePassword(password) && password === confirm && confirm.length > 0
    );
  }, [form]);

  const onFinish = async (values) => {
    const { password } = values;

    if (!userId) {
      message.error("Authentication token missing. Please login again.");
      router.push("/signup");
      return;
    }

    try {
      setLoading(true);
      const response = await clientApi.post("/merchant/set-password", {
        password,
        userId,
      });
      const { token } = response.data;
      Cookies.set("token", token);
      message.success("Password set successfully!");
      // Redirect to dashboard or wherever needed
      router.push("/onboarding");
    } catch (error) {
      handleApiError(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen">
      {/* Left blank space */}
      <div className="w-full bg-white hidden lg:block"></div>

      {/* Right password creation form */}
      <div className="flex w-[40rem] items-start justify-start pl-[4.625rem] pt-[2.8rem] flex-shrink-0 bg-[#F9F9F9]">
        <div className="max-w-[30rem]">
          <div className="w-[18.25rem]">
            <h1 className="text-[24px] text-black font-bold mb-2">
              Create a Password
            </h1>
            <p className="mb-1 text-[16px] text-[#808080]">
              Set a strong password to protect your account and access your
              services safely.
            </p>
          </div>

          <Form
            form={form}
            layout="vertical"
            className="space-y-4 mt-[5rem]"
            onValuesChange={() => {
              const { password, confirm } = form.getFieldsValue();
              setIsValid(
                validatePassword(password) &&
                  password === confirm &&
                  confirm.length > 0
              );
            }}
            onFinish={onFinish}
          >
            <Form.Item
              label="Create Password"
              name="password"
              rules={[{ required: true, message: "Password is required" }]}
            >
              <Input.Password
                className="h-[3.12rem] w-[26rem] rounded-[12px]"
                placeholder="Enter Password"
              />
            </Form.Item>

            <div className="text-[16px] text-[#999999] leading-6 ml-1">
              <p>Password must include:</p>
              <ul className="list-disc pl-4">
                <li>At least 8 characters</li>
                <li>One uppercase letter</li>
                <li>
                  One special character{" "}
                  <span className="text-[#aaa]">(e.g. !@#$%)</span>
                </li>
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
                    if (!value || getFieldValue("password") === value) {
                      return Promise.resolve();
                    }
                    return Promise.reject(new Error("Passwords do not match"));
                  },
                }),
              ]}
            >
              <Input.Password
                className="h-[3.12rem] w-[26rem] rounded-[12px]"
                placeholder="Re-enter Password"
              />
            </Form.Item>
            <div className="pt-[100px]">
              <Form.Item>
                <Button
                  htmlType="submit"
                  type="primary"
                  className={`rounded-[16px] w-[26rem] h-[3.375rem] ${
                    isValid
                      ? "bg-[#36BC69] text-white"
                      : "bg-[#B6B8B8] text-[#6B6E70]"
                  }`}
                  disabled={!isValid || loading}
                  loading={loading}
                >
                  Sign-In
                </Button>
              </Form.Item>
            </div>
          </Form>
        </div>
      </div>
    </div>
  );
};

export default CreatePasswordPage;
