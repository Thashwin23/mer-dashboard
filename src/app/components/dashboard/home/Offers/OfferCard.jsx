"use client";
import React, { useState } from "react";
import { Card, Progress, Tag } from "antd";
import { Pause, Edit2 } from "iconsax-react";
import dayjs from "dayjs";
import EditOfferDrawer from "./EditOfferDrawer";

const OfferCard = ({ data }) => {
  const offers = data?.offers || [];
  console.log("offers", offers);
  const [open, setOpen] = useState(false);
  const [selectedOfferId, setSelectedOfferId] = useState(null);

  const showDrawer = (offerId) => {
    setSelectedOfferId(offerId);
    setOpen(true);
  };

  const onClose = () => {
    setOpen(false);
    setSelectedOfferId(null);
  };

  return (
    <div className="flex flex-wrap gap-4 p-6 px-6 mx-8">
      {offers.length > 0 ? (
        offers.map((item) => (
          <Card
            key={item._id}
            className="w-[20.7rem] min-h-[10rem] rounded-[12px] shadow-sm border border-gray-200 relative"
            bodyStyle={{ padding: "16px" }}
          >
            <div className="flex justify-between mb-2">
              <p className="text-[#36bc69] font-bold">{item.offerCode}</p>
              <p className="text-[#979797] text-[14px] font-medium">
                valid till
                <span className="font-medium text-[#5a5a5a] ml-1 text-[14px]">
                  {item.validTo
                    ? dayjs(item.validTo).format("MMM D, YYYY")
                    : "-"}
                </span>
              </p>
            </div>

            {item.description?.length > 0 ? (
              <div className="text-[14px] text-[#5a5a5a] font-normal line-clamp-2">
                {item.description.map((line, index) => (
                  <span key={index}>
                    {line}
                    {index < item.description.length - 1 && " "}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-[14px] text-[#a0a0a0] italic">
                No description provided.
              </p>
            )}
            <div className="mt-1">
              <Progress
                strokeColor="#36bc69"
                percent={Math.min(
                  100,
                  Math.round((item.timesUsed / item.timesRedeemable) * 100)
                )}
                size="small"
                showInfo
              />
            </div>
            <div className="flex w-full absolute bottom-2 left-0 justify-between items-center mt-2 px-[1rem]">
              <div>
                {item.isActive ? (
                  <Tag
                    color="green"
                    className="font-semibold rounded-[8px] px-2 py-1"
                  >
                    Offer Active
                  </Tag>
                ) : (
                  <Tag
                    color="gold"
                    className="flex items-center font-semibold rounded-[8px] px-2 py-1"
                  >
                    <Pause variant="Bold" size={14} className="mr-1" />
                    <span>Offer Paused</span>
                  </Tag>
                )}
              </div>
              <div
                onClick={() => showDrawer(item._id)}
                className="mt-2 text-[#858585] text-[14px] flex justify-center items-center font-normal cursor-pointer"
              >
                <Edit2 size={16} variant="Bold" />
                <span className="ml-1">Edit</span>
              </div>
            </div>
          </Card>
        ))
      ) : (
        <Card className="w-full text-center text-gray-500 mt-4">
          No offers to display
        </Card>
      )}

      <EditOfferDrawer
        open={open}
        onClose={onClose}
        offerId={selectedOfferId}
      />
    </div>
  );
};

export default OfferCard;
