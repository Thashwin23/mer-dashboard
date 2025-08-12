"use client";

import OffersHeader from "@/app/components/dashboard/home/Offers/header";
import clientApi from "@/app/helpers/ClientApi";
import OfferCard from "@/app/components/dashboard/home/Offers/OfferCard";
import { useSearchParams } from "next/navigation";
import { useEffect, useState, Suspense } from "react";
import { Button, ConfigProvider, Spin } from "antd";
import { handleApiError } from "@/app/helpers/ErrorHandling";

export const dynamic = "force-dynamic";

function LayoutContent() {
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

  useEffect(() => {
    fetchOfferData(true);
  }, []);

  useEffect(() => {
    const shouldOpen = searchParams.get("setOpen");
    if (shouldOpen === "true") {
      setOpen(true);
    }
  }, [searchParams]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[100vh] bg-white">
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div className="bg-[#f9f9f9] w-full min-h-[100vh]">
      <OffersHeader
        data={offerData}
        fetchOfferData={fetchOfferData}
        setOpen={setOpen}
        open={open}
        count={MAX_LIMIT}
      />

      {offerData?.totalOffers >= MAX_LIMIT && (
        <div className="w-[90%] flex items-center justify-between mx-auto bg-[#228347] text-white h-14 mt-4 p-4 py-8 rounded-lg">
          <p className="font-semibold text-base">
            You’ve reached the limit for creating new offers.
            Connect with us to explore options.
          </p>
          <a href="mailto:sales@vitepe.com?subject=Request%20to%20Increase%20Offer%20Limit&body=Hi%20Vitepe%20Team%2C%0A%0AI%20have%20reached%20the%20current%20offer%20limit%20on%20my%20account%20and%20would%20like%20to%20increase%20it.%0A"><button

            className="px-4 py-2 bg-white text-black text-sm font-medium rounded-lg shadow hover:bg-gray-100"
          >
            Contact Sales
          </button>
          </a>
          {/* <ConfigProvider
            theme={{
              token: {
                colorPrimary: "#36BC69",
                colorBgContainer: "#ffffff",
              },
              components: {
                Button: {
                  colorText: "#36BC69",
                  colorBorder: "#36BC69",
                  colorPrimaryHover: "#f6ffed",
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
          </ConfigProvider> */}
        </div>
      )}

      <div>
        <OfferCard data={offerData} fetchOfferData={fetchOfferData} />
      </div>
    </div>
  );
}

export default function CreateOfferLayout() {
  return (
    <Suspense
      fallback={
        <div className="flex justify-center items-center min-h-[100vh] bg-white">
          <Spin size="large" />
        </div>
      }
    >
      <LayoutContent />
    </Suspense>
  );
}
