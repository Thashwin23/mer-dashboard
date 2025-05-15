// components/CustomerInteractionPanel.jsx
"use client";
import React, { useState } from "react";
import { Card, Button, Input, Avatar, Space, Typography } from "antd";
import profile from "@/../public/assests/profile.svg";
import Image from "next/image";
import { Copy, DiscountShape } from "iconsax-reactjs";

const { Text } = Typography;

const CustomerInteractionPanel = () => {
  const [customer, setCustomer] = useState(null); // null, scanned, accepted
  const [accepted, setAccepted] = useState(false);
  const [amount, setAmount] = useState("");
  const [discount, setDiscount] = useState("");
  const [toPay, setToPay] = useState("");

  const handleChange = (e, setter) => {
    const val = e.target.value;
    if (val === "" || (!isNaN(val) && Number(val) >= 0)) {
      setter(val);
    }
  };

  const copyToClipboard = (value) => {
    if (value !== "") {
      navigator.clipboard.writeText(`${value}`);
    }
  };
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
          <div className=" mx-[1.5rem] pt-8 w-[20rem] h-[13rem]">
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
          <div className="flex items-center rounded-xl space-x-4 p-3 m-4 bg-[#f2f2f2]">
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

          <div className="w-[16rem] m-14">
            <div>
              <p className="text-[#121613] text-[12px] font-medium">
                Bill Amount
              </p>
              <div className="flex items-center h-12 px-4 rounded-lg border justify-center border-gray-200 bg-white shadow-sm">
                <span className="text-green-500 text-2xl font-semibold">$</span>
                <input
                  inputMode="numeric"
                  pattern="[0-9]*"
                  value={amount}
                  onChange={(e) => {
                    if (!isNaN(Number(e.target.value))) {
                      setAmount(e.target.value);
                    }
                  }}
                  placeholder="0.00"
                  className="ml-1 w-24 text-[#858585] text-base font-medium outline-none bg-transparent"
                />
              </div>
            </div>

            <Button
              className="rounded-lg w-full text-[16px]  font-boldmb-6 h-[2.5rem] mt-3"
              type="primary"
            >
              Proceed
            </Button>
            <hr className="my-4" />
            <div className="flex p-2 mt- h-[4rem] border-color-[#ededed] gap-2 rounded-lg border-2">
              <DiscountShape
                size={40}
                className=" opacity-[0.9] text-[#A6D7B9]"
                variant="Bold"
              />
              <div className="flex gap-1 flex-col  justify-start text-sm text-gray-600">
                <span className="font-medium text-[#151515] text-[14px]">
                  Coupon applied
                </span>
                <span className="text-[#36BC69] text-[16px] font-bold ">
                  10PEROFF
                </span>
              </div>
            </div>

            {/* Discount */}
            <div className="flex mt-6 justify-between items-center">
              <span className="text-[#7a7a7a] text-[16px] font-medium">
                Discount
              </span>
              <div className="flex items-center justify-between px-[10px] py-1.5 border border-gray-200 rounded-lg bg-white shadow-sm min-w-[100px]">
                <div className="flex items-center">
                  <span className="text-[#151515] font-medium text-xl">$</span>
                  <input
                    type="text"
                    value={discount}
                    onChange={(e) => handleChange(e, setDiscount)}
                    className="ml-1 w-[5rem] text-[#151515] font-medium text-xl outline-none bg-transparent"
                  />
                </div>
                <div
                  className="h-auto text-[#979797] cursor-pointer"
                  onClick={() => copyToClipboard(discount)}
                >
                  <Copy size={16} className="text-[#979797]" />
                </div>
              </div>
            </div>

            {/* To Pay */}
            <div className="flex justify-between mt-5 items-center">
              <span className="text-[#7a7a7a] text-[16px] font-medium">
                To Pay
              </span>
              <div className="flex items-center justify-between px-[10px] py-1.5 border border-gray-200 rounded-lg bg-white shadow-sm min-w-[100px]">
                <div className="flex items-center">
                  <span className="text-[#151515] font-medium text-xl">$</span>
                  <input
                    type="text"
                    value={toPay}
                    onChange={(e) => handleChange(e, setToPay)}
                    className="ml-1 w-[5rem] text-[#151515] font-medium text-xl outline-none bg-transparent"
                  />
                </div>
                <div
                  className="h-auto text-[#979797] cursor-pointer"
                  onClick={() => copyToClipboard(toPay)}
                >
                  <Copy size={16} className="text-[#979797]" />
                </div>
              </div>
            </div>
            <div className="flex justify-end mt-5 gap-5 w-[16rem]">
              <Button className="bg-[#e5e5e5] font-medium text-[#676767] rounded-lg h-[2rem] w-[7rem] ">
                Cancel
              </Button>
              <Button type="primary" className=" font-medium h-[2rem] w-[7rem]">
                Confirm
              </Button>
            </div>
          </div>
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
