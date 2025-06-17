"use client";

import React, { useEffect, useState } from "react";
import { Modal, Spin } from "antd";
import clientApi from "@/app/helpers/ClientApi";
import { handleApiError } from "@/app/helpers/ErrorHandling";
import OfferInsights from "./OfferInsights";
import DemoScatter from "../Analytics/chart";

const OfferAnalyticsModal = ({ visible, onClose, offerId }) => {
  const [offerInsightsData, setOfferInsightsData] = useState(null);
  const [loading, setLoading] = useState(true);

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

  return (
    <Modal open={visible} onCancel={onClose} footer={null} width={900}>
      {loading ? (
        <div className="flex justify-center items-center h-[2rem]">
          <Spin size="large" />
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 items-stretch p-2">
          <div className="h-full">
            <OfferInsights data={offerInsightsData} />
          </div>
          <div className="h-full">
            <div className="rounded-lg shadow-sm bg-[#e4e4e4] h-full">
              <DemoScatter
                data={offerInsightsData?.claimDistributionByDay || []}
                loading={loading}
              />
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
};

export default OfferAnalyticsModal;
