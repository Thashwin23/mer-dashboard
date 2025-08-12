"use client";

import React from "react";
import Image from "next/image";
import { Button } from "antd";
import { ArrowRightOutlined } from "@ant-design/icons";
import url from "@/app/api/api";

// Import from public/assets
import vitepeLogo from "@/../public/assests/logo.svg";

const WelcomeModal = ({ handleNext, data, merchantData }) => {
  const imageUrl = `${url}dashboard/screenshot/${data?.merchantId}`;
  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center p-4 font-dm-sans">
      {/* Modal */}
      <div className=" bg-white shadow-2xl rounded-2xl overflow-hidden">
        {/* Top Section */}
        <div className="bg-gradient-to-b from-[#1E1E1E] to-[#0A2E1A] p-10 md:p-10 text-white relative overflow-hidden">
          <div className="flex flex-col md:flex-row items-start justify-between gap-10">
            {/* Left */}
            <div className="md:w-1/2 space-y-16 text-center md:text-left">
              <Image
                src={vitepeLogo}
                alt="Vite.pe Logo"
                className="mx-auto md:mx-0"
                width={90}
                height={30}
                priority
              />

              <div className="space-y-3">
                <h1 className="text-2xl md:text-3xl font-bold text-[#63D78E]">
                  {merchantData?.name} is now live on Vitepe
                </h1>
                <p className="text-sm text-gray-300 max-w-md mx-auto md:mx-0">
                  Welcome aboard! Your restaurant profile is now live and ready
                  to attract new diners.
                </p>
              </div>
            </div>

            {/* Right */}
            <div className="md:w-1/2 flex justify-center relative">
              <img
                src="/assests/phone.png"
                alt="Phone Frame"
                className="w-52 h-92 absolute bottom-[-27rem] "
              />
              <img
                src={imageUrl}
                alt="Phone Frame"
                className="w-52 h-92 absolute bottom-[-10rem] "
              />
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="bg-white p-10">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <p className="text-gray-700 text-base md:w-3/5 text-center md:text-left mb-6 md:mb-0">
              Take a quick tour to see how customers claim offers and how you
              can set up your first one.
            </p>
            <Button
              onClick={handleNext}
              type="primary"
              size="large"
              className="!bg-[#28A745] hover:!bg-[#218838] !border-none !text-white !font-bold !rounded-lg !px-6 !py-5 flex items-center justify-center"
            >
              Take the Tour <ArrowRightOutlined className="ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeModal;
