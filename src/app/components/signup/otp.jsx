"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Form, Button, message, Input } from "antd";
import { useGeneralContext } from "@/app/context/GeneralContextProvider";
import apiClient from "@/app/helpers/interceptor";
import { useRouter } from "next/navigation";

const OTPPage = () => {
  const { sessionId, setUserId } = useGeneralContext();
  const [form] = Form.useForm();
  const [otp, setOtp] = useState("");
  const [isFormValid, setIsFormValid] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  // Enable submit only when 6-digit OTP is filled
  useEffect(() => {
    setIsFormValid(otp.length === 6);
  }, [otp]);

  const onFinish = async () => {
    console.log(otp, sessionId);
    if (!sessionId) {
      message.error("Session expired, please login again.");
      router.push("/login");
      return;
    }

    try {
      setLoading(true);

      const response = await apiClient.post("/merchant/verifyOTP", {
        sessionID: sessionId,
        otp,
      });

      message.success("Verification successful!");
      console.log(response?.data);
      setUserId(response?.data?.userId);
      router.push("/signup/createpassword");
    } catch (error) {
      message.error(
        error?.response?.data?.message || "Verification failed, try again!"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen">
      {/* Left blank space */}
      <div className="w-full bg-white hidden lg:block"></div>

      {/* Right login form */}
      <div className="flex w-[40rem] items-start justify-start pl-[4.7rem] pt-[2.8rem] flex-shrink-0 bg-[#F9F9F9]">
        <div className="max-w-[30rem]">
          <div className="w-[18.25rem]">
            <h1 className="text-[24px] text-black font-bold mb-2">Enter OTP</h1>
            <p className="mb-1 text-[16px] text-[#808080]">
              We’ve sent a one-time password to your Phone Number. Enter it
              below to verify your store
            </p>
          </div>

          <p className="pt-[22px] text-[16px] text-[#121613] font-medium">
            Already have an account?{" "}
            <Link href="/register" className="text-[#36BC69] hover:underline">
              Go to Login
            </Link>
          </p>

          <Form
            layout="vertical"
            form={form}
            className="space-y-4 mt-[5rem]"
            onFinish={onFinish}
          >
            <div className="w-[27rem]">
              <Form.Item
                name="otp"
                label="OTP"
                rules={[
                  { required: true, message: "Please enter the OTP" },
                  { len: 6, message: "OTP must be exactly 6 digits" },
                ]}
              >
                <Input.OTP
                  length={6}
                  size="large"
                  autoFocus
                  onChange={(value) => setOtp(value)}
                  className="!rounded-[12px]"
                />
              </Form.Item>
            </div>

            <div className="pt-[14rem]">
              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  className={`rounded-[16px] w-[25rem] h-[3.375rem] ${
                    isFormValid
                      ? "bg-[#36BC69] text-white"
                      : "bg-[#B6B8B8] text-[#656767]"
                  }`}
                  disabled={!isFormValid || loading}
                  loading={loading}
                >
                  Verify
                </Button>
              </Form.Item>
            </div>
          </Form>
        </div>
      </div>
    </div>
  );
};

export default OTPPage;
