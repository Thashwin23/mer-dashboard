import React, { useState } from "react";
import { Card, Typography, Tag } from "antd";
import { Pause, TimerPause } from "iconsax-reactjs";
import { motion, AnimatePresence } from "framer-motion";

const { Text } = Typography;

const offers = [
  {
    id: 1,
    title: "OFFER10",
    validity: "May 15, 2025",
    description: "Get 10% off on purchases over $45",
    discount: "Get up to $30 max discount.",
    status: "paused",
  },
  {
    id: 2,
    title: "OFFER10",
    validity: "May 15, 2025",
    description: "Get 10% off on purchases over $45",
    discount: "Get up to $30 max discount.",
    status: "paused",
  },
  {
    id: 3,
    title: "OFFER20",
    validity: "May 20, 2025",
    description: "Save 20% on orders above $100",
    discount: "Maximum discount $50.",
    status: "active",
  },
  {
    id: 4,
    title: "OFFER5",
    validity: "May 10, 2025",
    description: "5% off all orders",
    discount: "No minimum order.",
    status: "active",
  },
];

const OngoingOffers = () => {
  const [viewAll, setViewAll] = useState(false);
  const visibleOffers = viewAll ? offers : offers.slice(0, 2);

  return (
    <div>
      {/* Header Section */}
      <div className="flex justify-start items-center mb-2">
        <p className="mb-0 uppercase text-[14px] text-[#858585] font-medium">
          Ongoing Offers ({offers.length})
        </p>

        {offers.length > 2 && (
          <span
            onClick={() => setViewAll(!viewAll)}
            className="pl-6 text-[14px] text-[#000000] font-medium cursor-pointer"
          >
            {viewAll ? "Show less" : "View all >"}
          </span>
        )}
      </div>

      {/* Offers Section */}
      {offers.length < 0 ? (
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
            className="flex flex-wrap gap-4"
          >
            {visibleOffers.map((offer) => (
              <Card
                key={offer.id}
                className="w-[19.81rem] h-[7.81rem] rounded-[12px] shadow-sm border border-gray-200"
                bodyStyle={{ padding: "16px" }}
              >
                <div className="flex justify-between mb-2">
                  <p className="text-[#36bc69] font-bold ">{offer.title}</p>
                  <p className="text-[#979797] text-[14px] font-medium">
                    valid till{" "}
                    <span className="font-medium text-[#5a5a5a] text-[14px]">
                      {offer.validity}
                    </span>
                  </p>
                </div>
                <p className="text-[14px] text-[#5a5a5a] font-medium">
                  {offer.description}
                </p>
                <p className="text-[14px] text-[#5a5a5a] font-medium">
                  {offer.discount}
                </p>

                {offer.status === "paused" ? (
                  <div className=" flex items-center ">
                    <Tag
                      color="gold"
                      className="flex items-center font-semibold rounded-[8px] px-2 py-1"
                    >
                      <Pause variant="Bold" size={14} className="mr-1" />
                      <span>Offer paused</span>
                    </Tag>
                  </div>
                ) : (
                  <div className="flex items-center font-semibold rounded-[8px]  py-1">
                    <Tag color="green">Offer Active</Tag>
                  </div>
                )}
              </Card>
            ))}
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
};

export default OngoingOffers;
