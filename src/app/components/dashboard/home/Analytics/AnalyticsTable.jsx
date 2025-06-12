"use client";
import { Table } from "antd";

const AnalyticsTableSection = ({ data }) => {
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
    <Table
      columns={columns}
      dataSource={data}
      pagination={10}
      style={{ height: "100%" }}
    />
  );
};

export default AnalyticsTableSection;
