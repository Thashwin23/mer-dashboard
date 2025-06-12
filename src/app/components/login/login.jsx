"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Form, Input, Button, message } from "antd";
import Cookies from "js-cookie";
import clientApi from "@/app/helpers/ClientApi";
import { handleApiError } from "@/app/helpers/ErrorHandling";
import clearCachesByServerAction from "@/app/helpers/RefreshPage";

const LoginPage = () => {
  const [form] = Form.useForm();
  const [isFormValid, setIsFormValid] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  // Redirect to dashboard if token already exists
  useEffect(() => {
    const token = Cookies.get("token");
    if (token) {
      router.push("/dashboard/home");
    }
  }, [router]);

  // Check form validity
  useEffect(() => {
    const unsubscribe = form.subscribe?.(() => {
      const { phone, password } = form.getFieldsValue();
      setIsFormValid(!!phone && !!password);
    });

    return () => unsubscribe?.();
  }, [form]);

  const onFinish = async (values) => {
    const { phone, password } = values;
    setLoading(true);
    try {
      const res = await clientApi.post("merchant/login", {
        phone: phone,
        password,
      });
      console.log("res", res);
      const { token, isOnboardingDone } = res.data;

      Cookies.set("token", token);
      message.success("Login successful!");
      if (isOnboardingDone) {
        router.push("/dashboard/home");
        clearCachesByServerAction("/dashboard/home");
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
    <div className="flex min-h-screen">
      <div className="w-full bg-white hidden lg:block"></div>

      <div className="flex w-[40rem] items-start justify-start pl-[4.625rem] pt-[2.8rem] flex-shrink-0 bg-[#F9F9F9]">
        <div className=" max-w-[30rem]">
          <div className="w-[18.25rem] ">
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
            onValuesChange={() => {
              const { phone, password } = form.getFieldsValue();
              setIsFormValid(!!phone && !!password);
            }}
            onFinish={onFinish}
          >
            <div className="w-[26rem] mt-[5rem]">
              <Form.Item
                className="text-[#121613] font-medium"
                label="Phone Number"
                name="phone"
                rules={[
                  { required: true, message: "Phone number is required" },
                ]}
              >
                <Input
                  className="h-[3.12rem] w-[26rem] rounded-[12px] !select-none"
                  placeholder="Enter Phone Number"
                />
              </Form.Item>

              <Form.Item
                className="text-[#121613] font-medium"
                label="Password"
                name="password"
                rules={[{ required: true, message: "Password is required" }]}
              >
                <Input.Password
                  className="h-[3.12rem] w-[26rem] rounded-[12px] !select-none"
                  placeholder="Enter Password"
                />
              </Form.Item>

              <div className="text-left mt-[-20px]">
                <Link
                  href="/forgot-password"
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

          <p className="pb-[18px] text-[16px] text-gray-600 text-center">
            Billing counter login?{" "}
            <Link
              href="/billing-login"
              className="text-[#36BC69] hover:underline"
            >
              Click here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
