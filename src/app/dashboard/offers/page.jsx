// components/DashboardLayout.jsx
"use client";
import OffersHeader from "@/app/components/dashboard/home/Offers/header";
import clientApi from "@/app/helpers/ClientApi";
import OfferCard from "@/app/components/dashboard/home/Offers/OfferCard";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Button, ConfigProvider, Spin } from "antd";

export const dynamic = "force-dynamic";
export default function CreateOfferLayout() {
  const searchParams = useSearchParams();
  const [offerData, setOfferData] = useState([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  let MAX_LIMIT = 3;

  const fetchOfferData = async (showLoader = false) => {
    if (showLoader) setLoading(true);
    try {
      const response = await clientApi.get("/offer/offers");
      setOfferData(response.data);
    } catch (error) {
      handleApiError(error);
    } finally {
      if (showLoader) setLoading(false);
    }
  };

  // 📦 Initial load
  useEffect(() => {
    fetchOfferData(true); // with loading only on mount
  }, []);

  useEffect(() => {
    const shouldOpen = searchParams.get("setOpen");
    if (shouldOpen === "true") {
      setOpen(true);
    }
  }, [searchParams]);

  return (
    <>
      {loading ? (
        <div className="flex justify-center items-center min-h-[100vh] bg-white">
          <Spin size="large" />
        </div>
      ) : (
        <div id className="bg-[#f9f9f9] w-full min-h-[100vh]">
          <OffersHeader
            data={offerData}
            fetchOfferData={fetchOfferData}
            setOpen={setOpen}
            open={open}
            count={MAX_LIMIT}
          />
          {offerData?.totalOffers >= MAX_LIMIT && (
            <div className="w-[90%] flex items-center justify-between mx-auto bg-[#228347] text-white h-14 mt-4 p-4 py-8  rounded-lg">
              <p className="font-semibold text-base ">
                You’ve hit the offer limit on your current plan. Upgrade to our
                growth plan to create more.
              </p>

              <ConfigProvider
                theme={{
                  token: {
                    colorPrimary: "#36BC69", // text color for primary button
                    colorBgContainer: "#ffffff", // background color
                  },
                  components: {
                    Button: {
                      colorText: "#36BC69", // text color for default button
                      colorBorder: "#36BC69", // border color
                      colorPrimaryHover: "#f6ffed", // optional hover effect
                      borderRadius: 8,
                      fontWeight: 600,
                    },
                  },
                }}
              >
                <Button
                  style={{
                    backgroundColor: "#ffffff",
                    color: "#36BC69",
                    borderColor: "#36BC69",
                  }}
                  size="middle"
                >
                  View Plans
                </Button>
              </ConfigProvider>
            </div>
          )}
          <div>
            <OfferCard data={offerData} fetchOfferData={fetchOfferData} />
          </div>
        </div>
      )}
    </>
  );
}
