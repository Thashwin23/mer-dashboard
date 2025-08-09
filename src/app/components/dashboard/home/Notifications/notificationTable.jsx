"use client";
import React from "react";
import { Table, Image } from "antd";
import moment from "moment";

const capitalizeFirstLetter = (str) =>
  str.charAt(0).toUpperCase() + str.slice(1);

const getStatusStyle = (status) => {
  switch (status?.toLowerCase()) {
    case "sent":
      return "bg-green-100 text-green-600";
    case "failed":
      return "bg-red-100 text-red-600";
    case "scheduled":
      return "bg-yellow-100 text-yellow-600";
    default:
      return "bg-gray-100 text-gray-600";
  }
};

// Columns

const NotificationTable = ({ notificationsData }) => {
  const CommunColumns = [
    {
      title: "Title",
      dataIndex: "title",
      key: "title",
    },
    {
      title: "Message",
      dataIndex: "message",
      key: "message",
    },
    {
      title: "Date",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (_, record) => (
        <div>{moment(record.createdAt).format("MMM D, YYYY ")}</div>
      ),
    },
    {
      title: "Image",
      key: "image",
      render: (_, record) =>
        record?.image?.includes("/") && (
          <div className="w-[50px] h-[50px] relative rounded-[10px] overflow-hidden">
            <Image
              alt={record.title}
              src={record.image}
              preview={false}
              width={50}
              height={50}
              className="object-cover rounded-lg"
            />
          </div>
        ),
    },
    {
      title: "No. of Recipients",
      dataIndex: "recipients",
      key: "recipients",
      render: (_, record) => <div>{record?.recipients?.length}</div>,
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (_, record) => (
        <div
          className={`w-[5.5rem] h-[1.4rem] text-[12px] font-semibold ${getStatusStyle(
            record.status ?? ""
          )} rounded-[40px] flex justify-center items-center`}
        >
          {capitalizeFirstLetter(record?.status ?? "")}
        </div>
      ),
    },
  ];

  return (
    <div className="rounded-lg shadow w-[78rem] p-4 mt-10 bg-white">
      <div className="mb-4 text-lg font-bold text-[#636363]">Notifications</div>
      <Table
        className="custom-customer-table"
        columns={CommunColumns}
        dataSource={notificationsData?.notifications}
        rowKey="_id"
      />
    </div>
  );
};

export default NotificationTable;
