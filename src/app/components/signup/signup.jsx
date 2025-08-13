"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { Form, Input, Button, message } from "antd";
import clientApi from "@/app/helpers/ClientApi";
import { handleApiError } from "@/app/helpers/ErrorHandling";
import { useGeneralContext } from "@/app/context/GeneralContextProvider";
import { useRouter } from "next/navigation";
import { Checkbox } from "antd";

const SignUpPage = () => {
  const router = useRouter();
  const { setSessionId } = useGeneralContext();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [isEnabled, setIsEnabled] = useState(false);
  const [countryCode, setCountryCode] = useState("+1");
  const [isChecked, setIsChecked] = useState(false);
  console.log(isChecked, "vvv");

  const nameInputRef = useRef(null);

  const handlePhoneChange = (e) => {
    const onlyDigits = e.target.value.replace(/\D/g, "");
    if (onlyDigits.length <= 10) {
      form.setFieldsValue({ phone: onlyDigits });

      if (onlyDigits.length === 10 && nameInputRef.current) {
        nameInputRef.current.focus();
      }
    }
  };

  const handleFormChange = () => {
    const { phone, name } = form.getFieldsValue();
    const hasErrors = form.getFieldsError().some(({ errors }) => errors.length);
    const isValid =
      phone?.length === 10 && name?.trim().length > 0 && !hasErrors;
    console.log(isValid, "isvalid");
    setIsEnabled(isValid);
  };

  const onFinish = async (values) => {
    const { phone, name } = values;

    try {
      setLoading(true);
      const response = await clientApi.post("merchant/sendOTP", {
        phone: phone,
        countryCode: countryCode,
        name,
      });
      message.success("OTP sent successfully");
      setSessionId(response.data.sessionID);
      router.push("/signup/verify");
    } catch (error) {
      console.log(error, "error");
      handleApiError(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-[30rem] mb-8">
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
        initialValues={{ phone: "", name: "" }}
        onFieldsChange={handleFormChange}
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
            <div className="flex w-[26rem] h-[3.12rem] rounded-[12px] border border-[#d9d9d9] overflow-hidden bg-white">
              {/* Country code dropdown */}
              <div className="relative w-[5.5rem] border-r border-[#d9d9d9] flex items-center justify-center bg-[#f5f5f5] text-[#121613] font-medium text-[16px]">
                <select
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                  className="w-full h-full px-2 bg-transparent outline-none appearance-none cursor-pointer"
                >
                  <option value="+1">+1</option>
                  <option value="+91">+91</option>
                </select>
              </div>

              {/* Number input */}
              <input
                type="number"
                inputMode="numeric"
                maxLength={10}
                onChange={handlePhoneChange}
                placeholder="Enter Phone Number"
                className="flex-1 px-4 text-[16px] text-[#121613] placeholder-[#c2c2c2] outline-none border-none bg-white"
              />
            </div>
          </Form.Item>

          <Form.Item
            name="name"
            label={
              <span className="font-medium text-[#121613]">
                Restaurant Name
              </span>
            }
            rules={[
              { required: true, message: "Restaurant name is required" },
              {
                pattern: /^[A-Za-z ]+$/,
                message: "Only letters and spaces are allowed",
              },
            ]}
          >
            <Input
              ref={nameInputRef}
              placeholder="Enter Restaurant Name"
              onChange={(e) => {
                const cleaned = e.target.value.replace(/[^A-Za-z ]/g, "");
                form.setFieldsValue({ name: cleaned });
              }}
              className="font-medium text-[16px] border-color-[#e6e6e6] border-1 h-[3.2rem] rounded-xl placeholder-[#c2c2c2]"
            />
          </Form.Item>

          <div className="flex items-start gap-2  relative z-[50]">
            {/* Checkbox */}
            <Checkbox
              checked={isChecked}
              onChange={(e) => {
                setIsChecked(e.target.checked);
              }}
            />

            {/* Text with links */}
            <div className="text-sm text-[#121613]">
              I agree to our{" "}
              <span
                onClick={() => router.push("/terms-of-service")}
                className="underline cursor-pointer hover:text-green-600"
              >
                Terms of Service
              </span>{" "}
              and{" "}
              <span
                onClick={() => router.push("/privacy-policy")}
                className="underline cursor-pointer hover:text-green-600"
              >
                Privacy Policy
              </span>
            </div>
          </div>
        </div>

        <div className="pt-[14rem] absolute bottom-4">
          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              disabled={!(isEnabled && isChecked)}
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
  );
};

export default SignUpPage;
