"use client";
import React, { useState } from "react";
import { Card, Typography, Tag } from "antd";
import { usePathname } from "next/navigation";
import { Pause, TimerPause } from "iconsax-reactjs";
import { motion, AnimatePresence } from "framer-motion";
import dayjs from "dayjs";

const { Text } = Typography;

const OngoingOffers = ({ data, viewAllComp }) => {
  const pathname = usePathname();
  const [viewAll, setViewAll] = useState(false);
  const visibleOffers = viewAll ? data : data?.slice(0, 3);

  return (
    <div className="w-full ">
      {/* Header Section */}

      <div className="flex  justify-between items-center mt-[2rem] mb-[0.6rem]">
        <p className=" uppercase text-[14px] text-[#858585] font-medium">
          active Ongoing Offers ({data?.length})
        </p>
{viewAllComp}
       
      </div>

      {/* Offers Section */}
      {data?.length < 0 ? (
        <Card className="w-full text-center text-gray-500 mt-4">
          No ongoing Offers
        </Card>
      ) : (
        <AnimatePresence mode="wait">
          <motion.div
            key={viewAll ? "all" : "partial"}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-3  gap-2 w-full"
          >
            {visibleOffers?.map((data) => {
              const isExpired =
                data.validTo && dayjs().isAfter(dayjs(data.validTo));

              return (
                <Card
                  key={data.offerCode}
                  className="w-full min-h-[9rem] rounded-[12px] shadow-sm border border-gray-200"
                  bodyStyle={{ padding: "16px" }}
                >
                  <div className="flex justify-between mb-2 relative">
                    <p className="text-[#36bc69] font-bold ">
                      {data?.offerCode.toUpperCase()}
                    </p>
                    <p className="text-[#979797] text-[14px] font-medium">
                      valid till
                      <span className="font-medium text-[#5a5a5a] ml-1 text-[14px]">
                        {data?.validTo
                          ? dayjs(data.validTo).format("MMM D, YYYY")
                          : "-"}
                      </span>
                    </p>
                  </div>

                  {data.description?.length > 0 ? (
                    <div className="text-[14px] text-[#5a5a5a] font-normal line-clamp-2">
                      {data.description.map((line, index) => (
                        <span key={index}>
                          {line}
                          {index < data.description.length - 1 && " "}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-[14px] text-[#a0a0a0] italic">
                      No description provided.
                    </p>
                  )}

                  <div className="flex items-center font-semibold rounded-[8px] absolute bottom-1 py-1">
                    {isExpired ? (
                      <Tag color="red">Offer Expired</Tag>
                    ) : data.status === "paused" ? (
                      <Tag
                        color="gold"
                        className="flex items-center font-semibold rounded-[8px] px-2 py-1"
                      >
                        <Pause variant="Bold" size={14} className="mr-1" />
                        <span>Offer paused</span>
                      </Tag>
                    ) : (
                      <Tag color="green">Offer Active</Tag>
                    )}
                  </div>
                </Card>
              );
            })}
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
};

export default OngoingOffers;
