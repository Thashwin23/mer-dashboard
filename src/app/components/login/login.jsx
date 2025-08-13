"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Form, Input, Button, message } from "antd";
import Cookies from "js-cookie";
import clientApi from "@/app/helpers/ClientApi";
import { motion } from "framer-motion";
import { handleApiError } from "@/app/helpers/ErrorHandling";
import clearCachesByServerAction from "@/app/helpers/RefreshPage";

const LoginPage = () => {
  const [form] = Form.useForm();
  const [isFormValid, setIsFormValid] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const passwordRef = useRef(null);

  useEffect(() => {
    const token = Cookies.get("token");
    if (token) {
      router.push("/dashboard/home");
    }
  }, [router]);

  const onValuesChange = () => {
    const { phone, password } = form.getFieldsValue();
    setIsFormValid(!!phone && !!password);
  };

  const handlePhoneChange = (e) => {
    const onlyDigits = e.target.value.replace(/\D/g, "");
    if (onlyDigits.length <= 10) {
      form.setFieldsValue({ phone: onlyDigits });
      if (onlyDigits.length === 10 && passwordRef.current) {
        passwordRef.current.focus();
      }
    }
  };

  const onFinish = async (values) => {
    const { phone, password } = values;
    setLoading(true);
    try {
      const res = await clientApi.post("merchant/login", { phone, password });
      const { token, isOnboardingDone } = res.data;
      Cookies.set("token", token);
      message.success("Login successful!");

      if (isOnboardingDone) {
        clearCachesByServerAction("/dashboard/home");
        router.push("/dashboard/home");
      } else {
        router.push("/onboarding");
      }
    } catch (error) {
      handleApiError(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-12 min-h-screen">
      <div className="col-span-5 bg-white hidden lg:block">
        <img
          src="/assests/login.png"
          alt="Phone Frame"
          className="h-[100vh]  object-fill  "
        />
      <div className="col-span-5 bg-white hidden lg:block">
        <motion.div
          className="hidden lg:block lg:col-span-6 bg-white"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
        >
          <img
            src="/assests/login.png"
            alt="Phone Frame"
            className="h-[100vh] w-full object-fill  "
          />
        </motion.div>
      </div>

      <div className="flex col-span-7 items-center justify-center  bg-[#F9F9F9]">
      <div className="flex col-span-7 items-center justify-center  bg-[#F9F9F9]">
        <div className="max-w-[30rem]">
          <div className="w-[18.25rem]">
            <h1 className="text-[24px] text-black font-bold mb-2">Log-in</h1>
            <p className="mb-1 text-[16px] text-[#808080]">
              Enter your email or phone number and password to log in.
            </p>
          </div>

          <p className="pt-[22px] text-[16px] text-[#121613] font-medium">
            Don’t have an account?{" "}
            <Link href="/signup" className="text-[#36BC69] hover:underline">
              Create an account
            </Link>
          </p>

          <Form
            layout="vertical"
            form={form}
            className="space-y-4"
            onValuesChange={onValuesChange}
            onFinish={onFinish}
            initialValues={{ phone: "", password: "" }}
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
                <div className="flex w-[26rem] h-[3.12rem] rounded-[12px] border border-[#d9d9d9] overflow-hidden">
                  <div className="bg-[#f5f5f5] px-4 flex items-center justify-center text-[#121613] font-medium text-[16px]">
                    +1
                  </div>
                  <input
                    type="text"
                    maxLength={10}
                    onChange={handlePhoneChange}
                    placeholder="Enter Phone Number"
                    className="flex-1 px-4 text-[16px] font-medium  text-[#121613] placeholder-[#c2c2c2] placeholder:text-[15px] placeholder:font-normal outline-none border-none bg-white"
                  />
                </div>
              </Form.Item>

              <Form.Item
                className="text-[#121613] font-medium"
                label="Password"
                name="password"
                rules={[{ required: true, message: "Password is required" }]}
              >
                <Input.Password
                  ref={passwordRef}
                  className="h-[3.12rem] w-[26rem] rounded-[12px] !select-none"
                  placeholder="Enter Password"
                />
              </Form.Item>

              <div className="text-left mt-[-20px]">
                <Link
                  href="/signup/verify"
                  className="text-[#36BC69] text-[16px] hover:underline rounded-sm"
                >
                  Forgot Password?
                </Link>
              </div>
            </div>

            <div className="pt-[7rem]">
              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  className={`rounded-[16px] w-[26rem] h-[3.375rem] ${
                    isFormValid
                      ? "bg-[#36BC69] text-white"
                      : "bg-[#B6B8B8] text-[#656767]"
                  }`}
                  disabled={!isFormValid || loading}
                  loading={loading}
                >
                  Log-In
                </Button>
              </Form.Item>
            </div>
          </Form>

          {/* <p className="pb-[18px] text-[16px] text-gray-600 text-center">
            Billing counter login?{" "}
            <Link
              href="/billing-login"
              className="text-[#36BC69] hover:underline"
            >
              Click here
            </Link>
          </p> */}
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
