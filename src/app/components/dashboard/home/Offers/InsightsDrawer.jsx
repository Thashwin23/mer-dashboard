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
        <div className="grid grid-cols-12 gap-4 p-2 ">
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
      )}
    </Modal>
  );
};

export default OfferAnalyticsModal;
