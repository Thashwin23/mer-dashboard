"use client";
import React, { useState } from "react";
import { Table, Checkbox, Button, Space } from "antd";

const CustomerTable = ({ data }) => {
  const [selectedUserIds, setSelectedUserIds] = useState([]);

  console.log(selectedUserIds, "selectedUserIds");
  const handleCheckboxChange = (userId, checked) => {
    setSelectedUserIds((prev) =>
      checked ? [...prev, userId] : prev.filter((id) => id !== userId)
    );
  };

  const columns = [
    {
      title: "Select",
      dataIndex: "userId",
      key: "select",
      render: (userId) => (
        <Checkbox
          className="custom-checkbox"
          checked={selectedUserIds.includes(userId)}
          onChange={(e) => handleCheckboxChange(userId, e.target.checked)}
        />
      ),
    },
    {
      title: "User Name",
      dataIndex: "userName",
      key: "userName",
    },
    {
      title: "Total Orders",
      dataIndex: "totalOrdersPlaced",
      key: "totalOrdersPlaced",
    },
    {
      title: "Total Amount",
      dataIndex: "totalOrderAmount",
      key: "totalOrderAmount",
    },
    {
      title: "Total Discount",
      dataIndex: "totalDiscount",
      key: "totalDiscount",
    },
    {
      title: "Last Order Date",
      dataIndex: "lastOrderDate",
      key: "lastOrderDate",
      render: (date) => new Date(date).toLocaleDateString(),
    },
    {
      title: "Action",
      key: "action",
    },
  ];

  return (
    <div className=" ml-32 rounded-lg shadow w-[78rem] p-4 mt-6">
      <Table
        className="custom-customer-table"
        columns={columns}
        dataSource={data}
        pagination={{ pageSize: 10 }}
        rowKey="userId"
      />
    </div>
  );
};

export default CustomerTable;
