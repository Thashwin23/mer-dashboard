"use client";
import { Typography } from "antd";
import ChangeIndicator from "@/app/helpers/ChangeIndicators";

const { Text } = Typography;

const AnalyticsSummaryCards = ({ data }) => {
  const summary = data || {};

  return (
    <div className="flex gap-4 h-[6.25rem] mt-[1rem]">
      {/* Total Orders */}
      <div className="flex flex-col items-start p-3 px-[1rem] justify-start bg-[#eaf4e7] w-[18.8rem] rounded-[1rem] shadow-sm">
        <div className="w-full flex items-start justify-between">
          <Text className="text-gray-600 font-medium text-[1rem]">
            Total Orders
          </Text>
          <ChangeIndicator change={summary.totalOrderValueChange} />
        </div>
        <div className="text-[#36BC69] text-[2rem] font-bold m-0">
          $
          {
            Number(summary?.totalOrderValue?.$numberDecimal || 0)
              .toFixed(2)
              .split(".")[0]
          }
          .
          <span className="text-[#73A485] font-medium">
            {
              Number(summary?.totalOrderValue?.$numberDecimal || 0)
                .toFixed(2)
                .split(".")[1]
            }
          </span>
        </div>
      </div>

      {/* Avg Order Value */}
      <div className="flex flex-col items-start p-3 px-[1rem] bg-[#f3f3f3] w-[18.8rem] rounded-[1rem] shadow-sm">
        <div className="w-full flex justify-between items-start">
          <Text className="text-gray-600 font-medium text-[1rem]">
            Avg Order Value
          </Text>
          <ChangeIndicator change={summary.avgOrderValueChange} />
        </div>
        <div className="text-[#333] text-[2rem] font-bold m-0">
          $
          {
            Number(summary.avgOrderValue || 0)
              .toFixed(2)
              .split(".")[0]
          }
          .
          <span className="text-[#8f8f8f] font-medium">
            {
              Number(summary.avgOrderValue || 0)
                .toFixed(2)
                .split(".")[1]
            }
          </span>
        </div>
      </div>

      {/* Offers Redeemed */}
      <div className="flex flex-col items-start p-3 px-[1rem] bg-[#E8EFF4] w-[18.8rem] rounded-[1rem] shadow-sm">
        <div className="w-full flex justify-between items-start">
          <Text className="text-gray-600 font-medium text-[1rem]">
            Offers Redeemed
          </Text>
          <ChangeIndicator change={summary.offersRedeemedChange} />
        </div>
        <div className="text-[#333] text-[2rem] font-bold m-0">
          {summary.offersRedeemed || 0}
        </div>
      </div>
    </div>
  );
};

export default AnalyticsSummaryCards;
