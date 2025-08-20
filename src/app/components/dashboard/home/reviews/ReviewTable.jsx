"use client";

import { Rate, Table } from "antd";
import moment from "moment";
import CustomerDrawer from "../Customers/singleCustomerDrawer";
import { useState } from "react";
import { Eye } from "iconsax-react";

const ReviewsTable = ({ data }) => {
  const [viewUserDrawerVisible, setViewUserDrawerVisible] = useState(false);
  const [drawerUserId, setDrawerUserId] = useState(null);

  const openViewUserDrawer = (userId) => {
    setDrawerUserId(userId);
    setViewUserDrawerVisible(true);
  };

  const columns = [
    {
      title: "Date",
      dataIndex: "date",
      key: "date",
      width: "20%",
      render: (date) => moment(date).format("MMM D, YYYY"),
    },
    {
      title: "Customer",
      dataIndex: "userName",
      key: "userName",
      width: "30%",
      render: (name, record) => (
        <div className="flex items-center gap-2">
          <span>{name}</span>

          <Eye
            onClick={() => openViewUserDrawer(record.userId)}
            variant="Linear"
            size={18}
            className="cursor-pointer"
            color="green"
          />
        </div>
      ),
    },
    {
      title: "Offer Code",
      dataIndex: "offerCode",
      key: "offerCode",
      width: "25%",
      render: (code) => <span className="font-semibold">{code}</span>,
    },
    {
      title: "Ratings",
      dataIndex: "rating",
      key: "rating",
      width: "25%",
      render: (rating) => (
        <Rate disabled style={{ color: "#36BC69" }} defaultValue={rating} />
      ),
    },
  ];

  return (
    <div className="rounded-lg shadow w-[78rem] p-4 mt-10 bg-white">
      <div className="mb-4 text-lg font-bold text-[#636363]">
        Reviews ({data?.length})
      </div>
      <Table
        columns={columns}
        dataSource={data}
        pagination={false}
        rowKey="key"
      />

      <CustomerDrawer
        visible={viewUserDrawerVisible}
        onClose={() => setViewUserDrawerVisible(false)}
        userId={drawerUserId}
      />
    </div>
  );
};

export default ReviewsTable;
