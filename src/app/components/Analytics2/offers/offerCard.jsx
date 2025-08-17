import React from "react";
import { Card, Tag, Typography } from "antd";

const { Title, Text } = Typography;

const OfferCard = ({ offerCode, ROI, timesUsed, totalSales, totalDiscount }) => (
  <Card
    className="border border-gray-200 rounded-xl bg-white w-full"
    bodyStyle={{ padding: "12px" }}
  >
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4">
      <div className="text-lg font-semibold text-gray-800 uppercase mb-2 sm:mb-0">
        {offerCode}
      </div>
      <Tag
        color="purple"
        className="text-sm font-semibold rounded-full px-3 py-1"
      >
        {`ROI: ${(ROI).toFixed(0)}%`} {/* ROI value should already include '%' */}
      </Tag>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-gray-600">
      <div className="flex flex-col">
        <div className="text-xs">Usage Rate</div>
        <div className="font-semibold text-base text-gray-800">{timesUsed.toFixed(0)}</div>
      </div>
      <div className="flex flex-col">
        <div className="text-xs">Cost</div> 
        <div className="font-semibold text-base text-gray-800">${totalDiscount.toFixed(2)}</div>
      </div>
      <div className="flex flex-col">
        <div className="text-xs">Revenue</div>
        <div className="font-semibold text-base text-gray-800">${totalSales.toFixed(2)}</div>
      </div>
    </div>
  </Card>
);

export default OfferCard;
