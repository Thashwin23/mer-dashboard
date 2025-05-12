"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Form, Input, Button } from "antd";

const SignUpPage = () => {
  const [form] = Form.useForm();
  const [isFormValid, setIsFormValid] = useState(false);

  // Check form validity on every change
  useEffect(() => {
    const unsubscribe = form.subscribe?.(() => {
      const { phone } = form.getFieldsValue();
      setIsFormValid(!!phone);
    });

    return () => unsubscribe?.();
  }, [form]);

  return (
    <div className="flex min-h-screen">
      {/* Left blank space */}
      <div className="w-full bg-white hidden lg:block"></div>

      {/* Right login form */}
      <div className="flex w-[40rem] items-start justify-start pl-[4.625rem] pt-[2.8rem] flex-shrink-0 bg-[#F9F9F9]">
        <div className=" max-w-[30rem]">
          <div className="w-[18.25rem] ">
            <h1 className="text-[24px] text-black font-bold mb-2">
              Let's Get You Started
            </h1>
            <p className="mb-1 text-[16px] text-[#808080]">
              Enter your email or mobile number to begin setting up your account
            </p>
          </div>

          <p className="pt-[22px] text-[16px] text-[#121613] font-medium">
            Already have an account?
            <Link href="/register" className="text-[#36BC69] hover:underline">
              Go to Login
            </Link>
          </p>

          <Form
            layout="vertical"
            form={form}
            className="space-y-4"
            onValuesChange={() => {
              const { phone } = form.getFieldsValue();
              setIsFormValid(!!phone);
            }}
          >
            <div className="w-[26rem] h-13.3125rem mt-[5rem]">
              <Form.Item
                className="text-[#121613]  font-medium"
                label="Phone Number"
                name="phone"
              >
                <Input
                  className="h-[3.12rem] w-[26rem] rounded-[12px] !select-none"
                  placeholder="Enter Phone Number"
                />
              </Form.Item>
            </div>
            <div className="pt-[14rem]">
              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  className={` rounded-[16px] w-[26rem] h-[3.375rem] ${
                    isFormValid
                      ? "bg-[#36BC69]  text-white"
                      : "bg-[#B6B8B8] text-[#656767]"
                  }`}
                  // disabled={!isFormValid}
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
