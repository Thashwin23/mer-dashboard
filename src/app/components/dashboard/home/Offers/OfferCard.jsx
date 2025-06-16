"use client";
import React, { useState } from "react";
import { Card, Progress, Tag } from "antd";
import { Pause, Edit2 } from "iconsax-react";
import dayjs from "dayjs";
import EditOfferDrawer from "./EditOfferDrawer";

const OfferCard = ({ data }) => {
  const offers = data?.offers || [];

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

  const rvf = {
    "repeat": 5,
    "firstTime": 8
  }
  const total = rvf.firstTime + rvf.firstTime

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

      <div className="bg-white text-black p-4 rounded-lg flex w-full flex-col">
        <div className="w-full flex justify-between">
          <div className="flex flex-col">
            <span className="text-gray-300 text-sm capitalize">Offer Analytics</span>
            <div className="text-lg text-green-700 font-bold">WELCOME</div>
          </div>
          <div className="flex flex-col">
            <span className="text-xs text-gray-300">Redemption Rate:</span>
            <span className="text-lg font-semibold text-blue-500">100%</span>
          </div>
        </div>
        <div className="grid grid-cols-2 p-4 pl-0 gap-4 w-[50%]">
          <div className="p-2 border border-gray-300 rounded flex flex-col">
            <span className="text-xs text-gray-300">AVG ORDER VALUE</span>
            <span className="tetx-lg text-gray-800">200</span>
          </div>

          <div className="p-2 border border-gray-300 rounded flex flex-col">
            <span className="text-xs text-gray-300">AVG ORDER VALUE</span>
            <span className="tetx-lg text-gray-800">200</span>
          </div>

          <div className="p-2 border border-gray-300 rounded flex flex-col">
            <span className="text-xs text-gray-300">Total Discounts</span>
            <span className="tetx-lg text-gray-800">200</span>
          </div>

          <div className="p-2 border border-gray-300 rounded flex flex-col">
            <span className="text-xs text-gray-300">Total Claims</span>
            <span className="tetx-lg text-gray-800">200</span>
          </div>
        </div>

        <div className="grid grid-cols-2">
          <div className="flex flex-col w-full p-3 border-gray-300 border rounded-lg">
            <span className="text-sm pb-4">Repeat vs First time</span>
            <div className="flex gap-1  w-[300px] justify-center items-center">

              <div className={`h-2 rounded-l-full bg-green-400 `} style={{ width: `${((rvf.firstTime / total) * 100).toFixed(0) * 3}px` }} />

              <div className={`h-2 rounded-r-full bg-blue-400 `} style={{ width: `${((rvf.repeat / total) * 100).toFixed(0) * 3}px` }} />
            </div>
            <div className="flex gap-1  w-[300px] justify-center items-center">

              <div className={`h-2 rounded-l-full text-xs text-black text-right`} style={{ width: `${((rvf.firstTime / total) * 100).toFixed(0) * 3}px` }} >Repeat</div>
              <div className="h-4 w-1 bg-gray-200" />
              <div className={`h-2 rounded-r-full text-xs text-black `} style={{ width: `${((rvf.repeat / total) * 100).toFixed(0) * 3}px` }} >First time </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OfferCard;
