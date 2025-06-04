"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Form, Input, Button, message } from "antd";
import clientApi from "@/app/helpers/ClientApi";
import { handleApiError } from "@/app/helpers/ErrorHandling";
import { useGeneralContext } from "@/app/context/GeneralContextProvider";
import { useRouter } from "next/navigation";

const SignUpPage = () => {
  const { setSessionId } = useGeneralContext();
  const [phoneNumber, setPhoneNumber] = useState("");
  const [name, setName] = useState("");

  const [isEnabled, setIsEnabled] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();
  const router = useRouter();

  const handleOnChange = (e) => {
    const value = e.target.value.replace(/\D/g, ""); // remove non-digits
    if (value.length <= 10) {
      setPhoneNumber(value);
      setIsEnabled(value.length === 10);
      form.setFieldsValue({ phone: value }); // update form value for submission
    }
  };

  const onFinish = async () => {
    try {
      setLoading(true);
      const response = await clientApi.post("/merchant/sendOTP", {
        phone: phoneNumber,
        name,
      });
      message.success("OTP sent successfully");
      setSessionId(response.data.sessionID);
      router.push("/signup/verify");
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

      {/* Right login form */}
      <div className="flex w-[40rem] items-start justify-start pl-[4.625rem] pt-[2.8rem] flex-shrink-0 bg-[#F9F9F9]">
        <div className="max-w-[30rem]">
          <div className="w-[18.25rem]">
            <h1 className="text-[24px] text-black font-bold mb-2">
              Let's Get You Started
            </h1>
            <p className="mb-1 text-[16px] text-[#808080]">
              Enter your email or mobile number to begin setting up your account
            </p>
          </div>

          <p className="pt-[22px] text-[16px] text-[#121613] font-medium">
            Already have an account?{" "}
            <Link href="/login" className="text-[#36BC69] hover:underline">
              Go to Login
            </Link>
          </p>

          <Form
            layout="vertical"
            form={form}
            onFinish={onFinish}
            className="space-y-4"
            initialValues={{ phone: "" }}
          >
            <div className="w-[26rem] mt-[5rem]">
              <Form.Item
                className="text-[#121613] font-medium"
                label="Phone Number"
                name="phone"
                rules={[
                  { required: true, message: "Phone number is required" },
                  {
                    len: 10,
                    message: "Phone number must be exactly 10 digits",
                  },
                ]}
              >
                <Input
                  value={phoneNumber}
                  onChange={handleOnChange}
                  maxLength={10}
                  className="h-[3.12rem] w-[26rem] rounded-[12px] !select-none"
                  placeholder="Enter Phone Number"
                />
              </Form.Item>
              <Form.Item
                label={
                  <span className="font-medium text-[#121613] text-[16px]">
                    Restaurant Name
                  </span>
                }
              >
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter Restaurant Name"
                  className="font-medium text-[#858585] text-[16px] border-color-[#e6e6e6] border-1 h-[3.2rem] rounded-xl"
                />
              </Form.Item>
            </div>
            <div className="pt-[14rem]">
              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  loading={loading}
                  disabled={!isEnabled}
                  className={`rounded-[16px] w-[26rem] h-[3.375rem] ${
                    isEnabled
                      ? "bg-[#36BC69] text-white"
                      : "bg-[#B6B8B8] text-[#656767]"
                  }`}
                >
                  Proceed
                </Button>
              </Form.Item>
            </div>
          </Form>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;
