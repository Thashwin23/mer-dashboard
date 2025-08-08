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

// Dummy data
const data = [
  {
    _id: "1",
    title: "Welcome Message",
    message: "Thanks for signing up! Stay tuned for updates.",
    createdAt: "2025-08-06T14:00:00Z",
    image: "https://via.placeholder.com/100",
    recipients: ["u1", "u2", "u3", "u4"],
    status: "sent",
  },
  {
    _id: "2",
    title: "System Maintenance",
    message: "We will be undergoing scheduled maintenance tonight.",
    createdAt: "2025-08-05T20:30:00Z",
    image: "https://via.placeholder.com/100",
    recipients: ["u5", "u6"],
    status: "scheduled",
  },
];

// Columns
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

const NotificationTable = () => {
  return (
    <div className="ml-32 rounded-lg shadow w-[78rem] p-4 mt-6  bg-white">
      <div className="mb-4 text-lg font-medium text-gray-600">
        Notifications
      </div>
      <Table
        className="custom-customer-table"
        columns={CommunColumns}
        dataSource={data}
        rowKey="_id"
      />
    </div>
  );
};

export default NotificationTable;
