// components/DashboardLayout.jsx
"use client";
import OffersHeader from "@/app/components/dashboard/home/Offers/header";
import clientApi from "@/app/helpers/ClientApi";
import OfferCard from "@/app/components/dashboard/home/Offers/OfferCard";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export const dynamic = "force-dynamic";
export default function CreateOfferLayout() {
  const searchParams = useSearchParams();
  const [offerData, setOfferData] = useState([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fetchOfferData = async () => {
      try {
        const response = await clientApi.get("/offer/offers");
        setOfferData(response.data);
      } catch (error) {
        handleApiError(error);
      }
    };

    fetchOfferData();
  }, []);

  useEffect(() => {
    const shouldOpen = searchParams.get("setOpen");
    if (shouldOpen === "true") {
      setOpen(true);
    }
  }, [searchParams]);

  return (
    <>
      <div id className="bg-[#f9f9f9] w-full min-h-[100vh]">
        <OffersHeader data={offerData} setOpen={setOpen} open={open} />
        <div>
          <OfferCard data={offerData} />
        </div>
      </div>
    </>
  );
}
