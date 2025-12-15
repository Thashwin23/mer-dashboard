// components/TransactionTablePanel.jsx
"use client";
import { Button, Table, Typography } from "antd";

import ChangeIndicator from "@/app/helpers/ChangeIndicators";
import dayjs from "dayjs";
import OngoingOffers from "./ongoingOffers";
import { useRouter } from "next/navigation";
import { ArrowRight, ArrowRight2, Chart2 } from "iconsax-react";
import CustomersLayout from "./CustomerList";

const { Title, Text } = Typography;

const TransactionTablePanel = ({ data }) => {
  const router = useRouter();
  const columns = [
    { title: "Customers", dataIndex: "userName" },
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

    { title: "Total", dataIndex: "total", render: (text) => `$${text}` },

    { title: "Discount", dataIndex: "discount", render: (text) => `$${text}` },
    { title: "Paid", dataIndex: "paidAmount", render: (text) => `$${text}` },
    { title: "Offer applied", dataIndex: "offerApplied" },
  ];

  const handleRouteToOffers = () => {
    router.push("/dashboard/offers");
  };
  const handleRouteToAnalytics = () => {
    router.push("/dashboard/analytics");
  };

  return (
    <div className="space-y-4 mt-[2rem] pb-[5rem]">
      <div className="flex items-center justify-between ">
        <p level={4} className="font-bold text-[#2c2c2c] text-[18px]">
          Live Performance
        </p>
        <div
          onClick={handleRouteToAnalytics}
          className="flex items-center justify-center cursor-pointer hover:bg-[#ededed] rounded-lg"
        >
          <Button
            type="text"
            iconPosition="end"
            className="text-[#2c2c2c] flex items-center justify-center font-semibold text-sm"
          >
            This Month
          </Button>{" "}
          <Chart2 variant="Linear" size={30} color="#5a5a5a" />
        </div>
      </div>

      <div className="flex gap-[2rem] h-[6.25rem] mt-[1rem]">
        <div className="flex flex-col items-start p-3 px-[1rem] justify-start bg-[#2c2c2c] w-[20rem] rounded-[1rem] shadow-sm">
          <div className="w-full flex items-start justify-between ">
            <Text className="text-gray-200 font-medium text-[1rem]">
              Revenue Tracked
            </Text>
            <ChangeIndicator change={data?.summaryChanges?.totalOrderValue} />
          </div>
          <div className="text-[#36BC69] text-[2rem] font-bold m-0">
            {`$${
              Number(data?.summaryStats?.totalOrderValue || 0)
                .toFixed(2)
                .split(".")[0]
            }`}
            .
            <span className="text-[#73A485] font-normal">
              {
                Number(data?.summaryStats?.totalOrderValue || 0)
                  .toFixed(2)
                  .split(".")[1]
              }
            </span>
          </div>
        </div>

        {/* Avg Order Value Card */}
        <div className="flex flex-col items-start p-3 px-[1rem] bg-[#2c2c2c] w-[20rem] rounded-[1rem] shadow-sm">
          <div className="w-full flex justify-between items-start">
            <Text className="text-gray-200 font-medium text-[1rem]">
              Active VIPs
            </Text>
            <ChangeIndicator change={data?.summaryChanges?.avgOrderValue} />
          </div>
          <div className="text-[#36BC69] text-[2rem] font-bold m-0">
            {`$${
              Number(data?.summaryStats?.avgOrderValue || 0)
                .toFixed(2)
                .split(".")[0]
            }`}
            .
            <span className="text-[#73A485] font-normal">
              {
                Number(data?.summaryStats?.avgOrderValue || 0)
                  .toFixed(2)
                  .split(".")[1]
              }
            </span>
          </div>
        </div>

        {/* Offers Redeemed Card */}
        <div className="flex flex-col items-start p-3 px-[1rem] bg-[#2c2c2c] w-[20rem] rounded-[1rem] shadow-sm">
          <div className="w-full flex justify-between items-start">
            <Text className="text-gray-200 font-medium text-[1rem]">
              Today's Visits
            </Text>
            <ChangeIndicator change={data?.summaryChanges?.offersRedeemed} />
          </div>
          <div className="text-[#36BC69] text-[2rem] font-bold m-0">
            {data?.summaryStats?.offersRedeemed}
          </div>
        </div>

        {/* <div className="flex flex-col items-start p-3 px-[1rem] bg-[#f3f3f3] w-[20rem] rounded-[1rem] shadow-sm">
          <div className="w-full flex justify-between items-start">
            <Text className="text-gray-600 font-medium text-[1rem]">
              Avg Order Value
            </Text>
            <ChangeIndicator change={data?.summaryStats?.avgOrderValueChange} />
          </div>
          <div className="text-[#36BC69] text-[2rem] font-bold m-0">
            {
              Number(data?.summaryStats?.avgOrderValue || 0)
                .toFixed(2)
                .split(".")[0]
            }
            .
            <span className="text-[#73A485] font-bold">
              {
                Number(data?.summaryStats?.avgOrderValue || 0)
                  .toFixed(2)
                  .split(".")[1]
              }
            </span>
          </div>
        </div> */}
      </div>
      {data?.ongoingOffers?.length > 0 && (
        <div className="flex justify-between ">
          <OngoingOffers
            data={data?.ongoingOffers}
            viewAllComp={
              <Button
                type="text"
                iconPosition="end"
                className="text-[#2c2c2c] flex items-center justify-center font-semibold text-sm"
                icon={<ArrowRight2 size={16} />}
                onClick={handleRouteToOffers}
              >
                View All
              </Button>
            }
          />
        </div>
      )}

      <div className="flex items-center justify-between ">
        <p className="text-[#858585] font-medium tracking-wide uppercase text-[14px] mt-[2rem]">
          Recent Transactions
        </p>
        {/* <Dropdown menu={counterMenu} trigger={["click"]}>
          <a
            onClick={(e) => e.preventDefault()}
            className="text-[14px] text-black font-medium cursor-pointer"
          >
            <Space>
              All counters
              <DownOutlined />
            </Space>
          </a>
        </Dropdown> */}
      </div>
      {/* <Table
        columns={columns}
        dataSource={data?.recentTransactions}
        bordered={false}
        locale={{
          emptyText: (
            <div className="flex justify-center items-center font-medium text-base text-gray-500 h-28">
              <p>No transaction activity yet.</p>
            </div>
          ),
        }}
        pagination={10}
        rowKey="name"
        className="bg-white"
      /> */}
      <CustomersLayout/>
    </div>
  );
};

export default TransactionTablePanel;
