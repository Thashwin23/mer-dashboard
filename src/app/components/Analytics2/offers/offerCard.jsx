import React from "react";
import { Card, Tag, Typography } from "antd";

const { Title, Text } = Typography;

const OfferCard = ({ title, roi, conversionRate, cost, revenue }) => (
  <Card
    className="border border-gray-200 rounded-xl bg-white w-[352px]"
    bodyStyle={{ padding: "12px" }}
  >
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
      <Title
        level={5}
        className="mb-4 sm:mb-0 text-gray-800 font-semibold uppercase"
      >
        {title}
      </Title>
      <Tag
        color="purple"
        className="text-sm font-semibold rounded-full px-3 py-1"
      >
        {`${roi}% ROI`}
      </Tag>
    </div>

    <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 text-gray-600">
      <div className="flex flex-col">
        <Text className="text-xs">Conversion Rate</Text>
        <Text className="font-semibold text-base text-gray-800">
          {conversionRate}
        </Text>
      </div>
      <div className="flex flex-col">
        <Text className="text-xs">Cost</Text>
        <Text className="font-semibold text-base text-gray-800">
          ${cost.toLocaleString()}
        </Text>
      </div>
      <div className="flex flex-col">
        <Text className="text-xs">Revenue</Text>
        <Text className="font-semibold text-base text-gray-800">
          ${revenue.toLocaleString()}
        </Text>
      </div>
    </div>
  </Card>
);

export default OfferCard;
