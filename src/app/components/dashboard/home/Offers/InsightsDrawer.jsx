"use client";

import React, { useEffect, useState } from "react";
import { Button, message, Modal, Spin } from "antd";
import clientApi from "@/app/helpers/ClientApi";
import { handleApiError } from "@/app/helpers/ErrorHandling";
import OfferInsights from "./OfferInsights";
import DemoScatter from "../Analytics/chart";
import dayjs from "dayjs";
import { ArrowRight2, Pause, Trash } from "iconsax-react";

const OfferAnalyticsModal = ({ visible, onClose, offerId, fetchOfferData }) => {
  const [offerInsightsData, setOfferInsightsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editLoading, setEditLoading] = useState(false);
  const [delLoading, setDelLoading] = useState(false);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    if (offerId && visible) {
      fetchOfferDataUsingId(offerId);
    }
  }, [offerId, visible]);

  const fetchOfferDataUsingId = async (id) => {
    try {
      setLoading(true);
      const res = await clientApi.get(`/offer/offers/${id}`);
      const offerData = res.data;
      setFormData(offerData);
    } catch (err) {
      handleApiError(err);
    } finally {
      setLoading(false);
    }
  };

  const deleteOffer = async (id) => {
    try {
      setDelLoading(true);
      const res = await clientApi.delete(`/offer/offers/${id}`);
      message.success(res?.data?.message || "Offer deleted successfully!");
      onClose();
      setFormData({});
      fetchOfferData();
    } catch (err) {
      handleApiError(err);
    } finally {
      setDelLoading(false);
    }
  };

  const toggleOffer = async (id) => {
    try {
      setEditLoading(true);
      const res = await clientApi.patch(`/offer/toggle/${id}`);
      message.success(res?.data?.message);
      onClose();
      fetchOfferData();
    } catch (err) {
      handleApiError(err);
    } finally {
      setEditLoading(false);
    }
  };

  useEffect(() => {
    if (!visible) return;

    const fetchData = async () => {
      setLoading(true);
      try {
        const insightsResponse = await clientApi.get(
          `/offer/offers-insights/${offerId}`
        );
        setOfferInsightsData(insightsResponse.data);
      } catch (error) {
        handleApiError(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [offerId, visible]);

  const isExpired = dayjs().isAfter(dayjs(formData?.validTo));

  return (
    <Modal open={visible} onCancel={onClose} footer={null} width={900}>
      {loading ? (
        <div className="flex justify-center items-center h-[2rem]">
          <Spin size="large" />
        </div>
      ) : (
        <div>
          <div className="flex gap-2 justify-end items-center p-3">
            {!isExpired && (
              <div>
                {formData.isActive ? (
                  <Button
                    loading={editLoading}
                    onClick={() => toggleOffer(offerId)}
                    style={{
                      backgroundColor: "#FEF3D6",
                      color: "#FFBB00",
                      border: "none",
                    }}
                  >
                    <Pause variant="Bold" size={19} color="#ffbb00" /> Pause
                    offer
                  </Button>
                ) : (
                  <Button
                    onClick={() => toggleOffer(offerId)}
                    loading={editLoading}
                    style={{
                      backgroundColor: "#36BC69",
                      color: "#ffffff",
                      border: "none",
                    }}
                  >
                    <ArrowRight2 variant="Bold" size={22} color="#ffffff" />{" "}
                    Resume offer
                  </Button>
                )}
              </div>
            )}

            <Button
              loading={delLoading}
              onClick={() => deleteOffer(offerId)}
              icon={<Trash variant="Bold" size={19} color="#CC0D0D" />}
              style={{
                backgroundColor: "#F6EBEB",
                color: "#CC0D0D",
                border: "none",
              }}
            >
              Delete offer
            </Button>
          </div>
          <div className="grid grid-cols-12 gap-4 p-2 overflow-x-auto ">
            <div className="h-full col-span-6 border rounded-lg shadow-sm">
              <OfferInsights data={offerInsightsData} />
            </div>

            <div className=" col-span-6 border rounded-lg shadow-sm ">
              <DemoScatter
                data={offerInsightsData?.claimDistributionByDay || []}
                loading={loading}
              />
            </div>
          </div>
          <div className="bg-black w-[98%] h-10 mx-2 rounded-lg mt-4 "></div>
        </div>
      )}
    </Modal>
  );
};

export default OfferAnalyticsModal;
