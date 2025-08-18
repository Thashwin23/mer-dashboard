"use client";
import clientApi from "@/app/helpers/ClientApi";
import { handleApiError } from "@/app/helpers/ErrorHandling";
import { Button, Popconfirm } from "antd";
import { Pause } from "iconsax-reactjs"; // You can change this icon if needed
import { useState } from "react";
import CreateOfferDrawer from "./CreateOfferDrawer";

const OffersHeader = ({ data, open, setOpen, count, fetchOfferData }) => {
  const [loading, setLoading] = useState(false);

  const pauseAllOffer = async (id) => {
    try {
      setLoading(true);
      const res = await clientApi.patch(`/offer/offer/pauseAll`);
      message.success(res?.data?.message);
    } catch (err) {
      handleApiError(err);
    } finally {
      setLoading(false);
    }
  };

  const showDrawer = () => {
    setOpen(true);
  };

  const onClose = () => {
    setOpen(false);
  };

  return (
    <div className="flex sticky justify-between items-center px-12 bg-[#e4e4e4] h-[3.8rem] p-4  w-full">
      {/* Left Section: Title & Location */}
      <div>
        <h3 className="text-[16px] font-semibold text-black mb-0">
          {data?.ongoingOffers}
        </h3>
        <p className="text-sm text-gray-500 mt-[-2px]">Ongoing Offers</p>
      </div>

      {/* Right Section: Switch and QR */}
      <div className="flex items-center gap-3 h-[2rem]">
        <Popconfirm
          title="Are you sure you want to pause all offers?"
          onConfirm={pauseAllOffer}
          okText="Yes"
          cancelText="No"
        >
          <div className=" flex gap-2 p-3  justify-between items-center rounded-lg h-[2rem]  cursor-pointer transition bg-white">
            <Pause size={24} color="#8F8F8F" variant="Bold" />
            <span className="text-black font-medium text-[14px]">
              Pause All
            </span>
          </div>
        </Popconfirm>

        <div className="h-[2rem] rounded-lg">
          <Button
            onClick={showDrawer}
            disabled={data?.totalOffers >= count}
            type="primary"
            style={{ borderRadius: "8px" }}
          >
            Create Offer
          </Button>
        </div>

        <CreateOfferDrawer
          open={open}
          onClose={onClose}
          fetchOfferData={fetchOfferData}
        />
      </div>
    </div>
  );
};

export default OffersHeader;
