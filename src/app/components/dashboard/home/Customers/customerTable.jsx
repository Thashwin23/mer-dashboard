"use client";
import React, { useState } from "react";
import { Table, Checkbox, Button, Space } from "antd";
import CustomerDrawer from "./singleCustomerDrawer";
import SendMessageDrawer from "./sendMessageDrawer";
import { Eye, Send2 } from "iconsax-react";
import moment from "moment";

const CustomerTable = ({ data, count }) => {
  const [selectedUserIds, setSelectedUserIds] = useState([]);
  const [viewUserDrawerVisible, setViewUserDrawerVisible] = useState(false);
  const [sendMessageDrawerVisible, setSendMessageDrawerVisible] =
    useState(false);
  const [drawerUserId, setDrawerUserId] = useState(null);
  const [recipients, setRecipients] = useState([]);

  const handleCheckboxChange = (userId, checked) => {
    setSelectedUserIds((prev) =>
      checked ? [...prev, userId] : prev.filter((id) => id !== userId)
    );
  };

  const openViewUserDrawer = (userId) => {
    setDrawerUserId(userId);
    setViewUserDrawerVisible(true);
  };

  const openSendMessageDrawer = (userId = null) => {
    if (userId) {
      setRecipients([userId]);
    } else {
      setRecipients(selectedUserIds);
    }
    setSendMessageDrawerVisible(true);
  };

  // const Data = [
  //   {
  //     userId: "u001",
  //     userName: "John Doe",
  //     totalOrdersPlaced: 12,
  //     totalOrderAmount: 12000,
  //     totalDiscount: 2500,
  //     lastOrderDate: "2025-07-25T14:30:00Z",
  //   },
  //   {
  //     userId: "u002",
  //     userName: "Jane Smith",
  //     totalOrdersPlaced: 8,
  //     totalOrderAmount: 8500,
  //     totalDiscount: 1200,
  //     lastOrderDate: "2025-07-28T09:15:00Z",
  //   },
  //   {
  //     userId: "u003",
  //     userName: "Michael Lee",
  //     totalOrdersPlaced: 15,
  //     totalOrderAmount: 15500,
  //     totalDiscount: 3000,
  //     lastOrderDate: "2025-07-27T17:45:00Z",
  //   },
  //   {
  //     userId: "u004",
  //     userName: "Emily Davis",
  //     totalOrdersPlaced: 6,
  //     totalOrderAmount: 6200,
  //     totalDiscount: 800,
  //     lastOrderDate: "2025-07-30T12:00:00Z",
  //   },
  // ];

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
      dataIndex: "totalDiscount",
      key: "totalDiscount",
      render: (text) => `$${text.toFixed(2)}`,
    },
    {
      title: "Total Discount",
      dataIndex: "totalDiscount",
      key: "totalDiscount",
      render: (_, record) => (
        <span>
          ${(record.totalOrderAmount - record.totalDiscount).toFixed(2)}
        </span>
      ),
    },

    {
      title: "Last Visit",
      dataIndex: "lastOrderDate",
      key: "lastOrderDate",
      render: (date) => moment(date).fromNow(),
    },
    {
      title: "Actions",
      key: "action",
      render: (_, record) => (
        <Space>
          <div
            onClick={() => openViewUserDrawer(record.userId)}
            className="flex items-center gap-1 font-normal bg-[#36bc69] text-white px-3 py-1 rounded-md cursor-pointer"
          >
            <Eye variant="Linear" size={18} color="#fff" />
            <span>View</span>
          </div>

          {/* <div
            onClick={() => openSendMessageDrawer(record.userId)}
            className="flex items-center gap-1 font-normal bg-[#36bc69] text-white px-3 py-1 rounded-md cursor-pointer"
          >
            <Send2 variant="Linear" size={20} color="#fff" />
            <span>Message</span>
          </div> */}
          <Button
            className="!py-3 !h-[2rem] "
            type="primary"
            onClick={() => openSendMessageDrawer(record.userId)}
            disabled={data.length >= count}
          >
            <Send2 variant="linear" size={20} /> Message
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div className="ml-32 rounded-lg shadow w-[78rem] p-4 mt-6 bg-white">
      <div className="mb-4 flex justify-between items-center">
        <div className="text-lg font-bold text-[#636363]">Customers</div>
        <Button
          className="!py-3 !h-[2rem] "
          type="primary"
          onClick={() => openSendMessageDrawer()}
          disabled={selectedUserIds.length === 0 || data?.length >= count}
        >
          <Send2 variant="linear" size={20} /> Send Message
        </Button>
      </div>

      <Table
        className="custom-customer-table"
        columns={columns}
        dataSource={data}
        pagination={{ pageSize: 10 }}
        rowKey="userId"
      />

      {/* Drawers */}
      <CustomerDrawer
        visible={viewUserDrawerVisible}
        onClose={() => setViewUserDrawerVisible(false)}
        userId={drawerUserId}
      />

      <SendMessageDrawer
        visible={sendMessageDrawerVisible}
        onClose={() => setSendMessageDrawerVisible(false)}
        recipients={recipients}
      />
    </div>
  );
};

export default CustomerTable;
