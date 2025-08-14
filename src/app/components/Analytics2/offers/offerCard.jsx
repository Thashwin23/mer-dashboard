import React from "react";
import { Card, Tag, Typography } from "antd";

const { Title, Text } = Typography;

const OfferCard = ({ offerName, roi, usageRate, cost, revenue }) => (
  <Card
    className="border border-gray-200 rounded-xl bg-white w-full"
    bodyStyle={{ padding: "12px" }}
  >
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4">
      <div className="text-xl font-semibold text-gray-800 uppercase mb-2 sm:mb-0">
        {offerName}
      </div>
      <Tag
        color="purple"
        className="text-sm font-semibold rounded-full px-3 py-1"
      >
        {`${roi}`} {/* ROI value should already include '%' */}
      </Tag>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-gray-600">
      <div className="flex flex-col">
        <div className="text-xs">Usage Rate</div>
        <div className="font-semibold text-base text-gray-800">{usageRate}</div>
      </div>
      <div className="flex flex-col">
        <div className="text-xs">Cost</div>
        <div className="font-semibold text-base text-gray-800">${cost}</div>
      </div>
      <div className="flex flex-col">
        <div className="text-xs">Revenue</div>
        <div className="font-semibold text-base text-gray-800">${revenue}</div>
      </div>
    </div>
  </Card>
);

export default OfferCard;
