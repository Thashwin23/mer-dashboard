// components/CustomerInteractionPanel.jsx
"use client";
import React, { useState } from "react";
import { Card, Button, Input, Avatar, Space, Typography } from "antd";
import profile from "@/../public/assests/profile.svg";
import Image from "next/image";
import { Copy } from "iconsax-reactjs";

const { Text } = Typography;

const CustomerInteractionPanel = () => {
  const [customer, setCustomer] = useState(null); // null, scanned, accepted
  const [accepted, setAccepted] = useState(false);

  const handleScan = () => {
    setCustomer({
      name: "Lebron James",
      phone: "+1 12345 67890",
    });
    setAccepted(false);
  };

  const handleAccept = () => setAccepted(true);
  const handleReject = () => {
    setCustomer(null);
    setAccepted(false);
  };

  return (
    <div className="w-full ">
      <Button type="primary" className="w-full" onClick={handleScan}>
        Simulate QR Scan
      </Button>
      <div className=" min-w-[22rem] bg-[#f2f2f2] ">
        {customer && !accepted && (
          <div className=" mx-[4rem] pt-8 w-[20rem] h-[13rem]">
            <p className="text-[14px] text-[#535353] font-medium">
              Please confirm if this is your customer
            </p>
            <div className="flex items-center rounded-xl space-x-4 p-3 mt-2 bg-white">
              <Image
                src={profile}
                alt="profile"
                className="h-[4rem] w-[4rem] rounded-[8px]"
              />

              <div>
                <Text className="font-bold text-[16px] text-[#151515]">
                  {customer.name}
                </Text>
                <p className="text-[12px] text-[#151515] font-medium">
                  {customer.phone}
                </p>
              </div>
            </div>
            <Space className="w-full justify-between mt-3">
              <Button
                className="w-[7.37rem] h-[2rem] rounded-[8px] text-[#676767] bg-[#e5e5e5] "
                onClick={handleReject}
              >
                Reject
              </Button>
              <Button
                className="w-[7.37rem] h-[2rem] rounded-[8px]"
                type="primary"
                onClick={handleAccept}
              >
                Accept
              </Button>
            </Space>
          </div>
        )}
      </div>

      {customer && accepted && (
        <div className="space-y-4">
          <div className="flex items-center rounded-xl space-x-4 p-3 m-2 bg-white">
            <Image
              src={profile}
              alt="profile"
              className="h-[4rem] w-[4rem] rounded-[8px]"
            />

            <div>
              <Text className="font-bold text-[16px] text-[#151515]">
                {customer.name}
              </Text>
              <p className="text-[12px] text-[#151515] font-medium">
                {customer.phone}
              </p>
            </div>
          </div>

          <Card className="space-y-4">
            <div>
              <Text className="font-semibold">Bill Amount</Text>
              <Input placeholder="$0.00" className="mt-1" />
            </div>

            <Button type="primary" block>
              Proceed
            </Button>

            <div className="flex justify-between text-sm text-gray-600">
              <span>Coupon applied</span>
              <span className="text-blue-600 font-medium cursor-pointer">
                10PEROFF
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span>Discount</span>
              <div className="flex items-center space-x-2">
                <span>$5.68</span>
                <Button
                  type="link"
                  size="small"
                  className="p-0 h-auto text-blue-500"
                  onClick={() => navigator.clipboard.writeText("$5.68")}
                >
                  <Copy />
                </Button>
              </div>
            </div>

            <div className="flex justify-between items-center">
              <span>To Pay</span>
              <div className="flex items-center space-x-2">
                <span>$51.12</span>
                <Button
                  type="link"
                  size="small"
                  className="p-0 h-auto text-blue-500"
                  onClick={() => navigator.clipboard.writeText("$51.12")}
                >
                  <Copy />
                </Button>
              </div>
            </div>

            <Button type="primary" block className="bg-green-600">
              Confirm
            </Button>
          </Card>
        </div>
      )}

      {!customer && (
        <Card className="text-center text-gray-500">
          Awaiting customer scan...
        </Card>
      )}
    </div>
  );
};

export default CustomerInteractionPanel;
