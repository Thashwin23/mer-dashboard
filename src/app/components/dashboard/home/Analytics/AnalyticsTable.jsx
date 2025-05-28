"use client";
import { Table } from "antd";

const AnalyticsTableSection = ({ data = [] }) => {
  const columns = [
    {
      title: "Offer name",
      dataIndex: "offerName",
      key: "offerName",
    },
    {
      title: "Views",
      dataIndex: "views",
      key: "views",
    },
    {
      title: "Claims",
      dataIndex: "claims",
      key: "claims",
    },
    {
      title: "Profit",
      dataIndex: "profit",
      key: "profit",
    },
  ];

  return (
    <div className="bg-white mt-8 p-4 rounded-xl shadow-md">
      <h2 className="text-lg font-semibold mb-4">Active offers summary</h2>
      <Table columns={columns} dataSource={data} pagination={false} />
    </div>
  );
};

export default AnalyticsTableSection;
