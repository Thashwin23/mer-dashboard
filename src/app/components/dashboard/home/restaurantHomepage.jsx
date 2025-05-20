// components/TransactionTablePanel.jsx
"use client";
import React from "react";
import { Table, Typography, Card, Dropdown, Menu, Space } from "antd";
import { DownOutlined } from "@ant-design/icons";

import { TrendUp } from "iconsax-reactjs";
import OngoingOffers from "./ongoingOffers";
import dayjs from "dayjs";

const { Title, Text } = Typography;

const TransactionTablePanel = ({ data }) => {
  const transactions = [
    {
      name: "Lebron James",
      date: "May 10, 2025 10:53 AM",
      total: "$56.80",
      discount: "$5.68",
      paid: "$51.12",
      offer: "10PEROFF",
    },
    {
      name: "Stephen Curry",
      date: "May 11, 2025 2:30 PM",
      total: "$42.50",
      discount: "$4.25",
      paid: "$38.25",
      offer: "15PEROFF",
    },
    {
      name: "Kevin Durant",
      date: "May 12, 2025 11:15 AM",
      total: "$78.00",
      discount: "$7.80",
      paid: "$70.20",
      offer: "20PEROFF",
    },
    {
      name: "Kawhi Leonard",
      date: "May 13, 2025 1:45 PM",
      total: "$65.00",
      discount: "$6.50",
      paid: "$58.50",
      offer: "5PEROFF",
    },
    {
      name: "Giannis Antetokounmpo",
      date: "May 14, 2025 3:00 PM",
      total: "$90.00",
      discount: "$9.00",
      paid: "$81.00",
      offer: "25PEROFF",
    },
    {
      name: "James Harden",
      date: "May 15, 2025 4:20 PM",
      total: "$55.00",
      discount: "$5.50",
      paid: "$49.50",
      offer: "10PEROFF",
    },
  ];

  const columns = [
    { title: "Name", dataIndex: "userName" },
    {
      title: "Date & time",
      dataIndex: "dateTime", // your raw datetime field name
      key: "dateTime",
      render: (value) => {
        if (!value) return "-";
        const dateObj = dayjs(value);
        return dateObj.format("MMM D, YYYY h:mm A");
      },
    },

    { title: "Total", dataIndex: "total" },
    { title: "Discount", dataIndex: "discount" },
    { title: "Paid", dataIndex: "paidAmount" },
    { title: "Offer applied", dataIndex: "offerApplied" },
  ];

  const counters = ["All counters", "Counter 1", "Counter 2", "Counter 3"];

  const counterMenu = {
    items: counters.map((counter) => ({
      key: counter,
      label: counter,
    })),
    onClick: ({ key }) => {
      console.log("Selected counter:", key);
      // You can add state update logic here
    },
  };

  return (
    <div className="space-y-4">
      <Title level={4}>Restaurant Summary</Title>

      <div className="flex gap-[2rem] h-[6.25rem]">
        <div className="flex flex-col items-start p- px-[1rem] justify-start bg-[#eaf4e7] w-[20rem] rounded-[1rem] shadow-sm border-">
          <div className="w-full flex items-start justify-between ">
            <Text className="text-gray-600 font-medium text-[1rem]">
              Total orders
            </Text>
            <div>
              <div className="flex items-end pb-2 space-x-1">
                <Text className="text-green-600 font-medium text-[1rem]">
                  20.6%
                </Text>
                <TrendUp variant="Bold" size={16} color="#16a34a" />
              </div>
            </div>
          </div>
          <div className="text-[#36BC69] text-[2rem] font-bold m-0">
            {`${
              Number(data?.summaryStats?.totalOrderValue || 0)
                .toFixed(2)
                .split(".")[0]
            }.`}
            <span className="text-[#73A485] font-bold">
              {
                Number(data?.summaryStats?.totalOrderValue || 0)
                  .toFixed(2)
                  .split(".")[1]
              }
            </span>
          </div>
        </div>
        <div className="flex flex-col items-start p-3 px-[1rem] bg-[#f3f3f3] w-[20rem] rounded-[1rem] shadow-sm ">
          <div className=" w-full flex justify-between items-start">
            <Text className="text-gray-600 font-medium text-[1rem]">
              Avg Order Value
            </Text>
            <div className="flex items-end space-x-1 pb-2">
              <Text className="text-green-600 font-medium text-[1rem]">
                2.5%
              </Text>
              <TrendUp variant="Bold" size={16} color="#16a34a" />
            </div>
          </div>
          <div className="text-[#36BC69] text-[2rem] font-bold m-0">
            {`${
              Number(data?.summaryStats?.avgOrderValue || 0)
                .toFixed(2)
                .split(".")[0]
            }.`}
            <span className="text-[#73A485] font-bold">
              {
                Number(data?.summaryStats?.avgOrderValue || 0)
                  .toFixed(2)
                  .split(".")[1]
              }
            </span>
          </div>
        </div>

        {/* Offers Redeemed */}
        <div className="flex flex-col items-start p-3 px-[1rem] bg-[#E8EFF4] w-[20rem] rounded-[1rem] shadow-sm ">
          <div className=" w-full flex justify-between items-start">
            <Text className="text-gray-600 font-medium text-[1rem]">
              Offers Redeemed
            </Text>
            <div className="flex items-end space-x-1 pb-2">
              <Text className="text-green-600 font-medium text-[1rem]">
                5.8%
              </Text>
              <TrendUp variant="Bold" size={16} color="#16a34a" />
            </div>
          </div>
          <div className="text-[#333] text-[2rem] font-bold m-0">
            {data?.summaryStats?.offersRedeemed}
          </div>
        </div>
      </div>

      <OngoingOffers data={data?.ongoingOffers} />

      <div className="flex items-center justify-between ">
        <p className="text-[#858585] font-medium tracking-wide uppercase text-[14px]">
          Recent Transactions
        </p>
        <Dropdown menu={counterMenu} trigger={["click"]}>
          <a
            onClick={(e) => e.preventDefault()}
            className="text-[14px] text-black font-medium cursor-pointer"
          >
            <Space>
              All counters
              <DownOutlined />
            </Space>
          </a>
        </Dropdown>
      </div>
      <Table
        columns={columns}
        dataSource={data?.recentTransactions}
        bordered={false}
        pagination={false}
        rowKey="name"
        className="bg-white"
      />
    </div>
  );
};

export default TransactionTablePanel;
