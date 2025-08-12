"use client";

import React from "react";
import { Table, Rate, Avatar } from "antd";
import moment from "moment";
import { User } from "iconsax-react";

const ReviewsTable = ({ data }) => {
  // Dummy data
  //   const data = [
  //     {
  //       key: "1",
  //       date: "2025-08-10",
  //       customer: "John Doe",
  //       offerCode: "OFF50",
  //       rating: 4,
  //     },
  //     {
  //       key: "2",
  //       date: "2025-08-09",
  //       customer: "Jane Smith",
  //       offerCode: "SUMMER30",
  //       rating: 5,
  //     },
  //     {
  //       key: "3",
  //       date: "2025-08-08",
  //       customer: "Michael Lee",
  //       offerCode: "NEW20",
  //       rating: 3,
  //     },
  //   ];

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
      dataIndex: "customer",
      key: "customer",
      width: "30%",
      render: (name) => (
        <div className="flex items-center gap-2">
          <span>{name}</span>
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
      dataIndex: "ratings",
      key: "ratings",
      width: "25%",
      render: (rating) => <Rate disabled defaultValue={rating} />,
    },
  ];

  return (
    <div className="rounded-lg shadow w-[78rem] p-4 mt-10 bg-white">
      <div className="mb-4 text-lg font-bold text-[#636363]">
        Reviews ({data.length})
      </div>
      <Table
        columns={columns}
        dataSource={data}
        pagination={false}
        rowKey="key"
      />
    </div>
  );
};

export default ReviewsTable;
