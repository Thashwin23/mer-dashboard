// components/DashboardLayout.jsx
import OffersHeader from "@/app/components/dashboard/home/Offers/header";
import serverApi from "@/app/helpers/ServerApi";
import OfferCard from "@/app/components/dashboard/home/Offers/OfferCard";

export default async function CreateOfferLayout() {
  try {
    const [offerData] = await Promise.all([serverApi.get("/offer/offers")]);

    return (
      <>
        <div className="bg-[#f9f9f9] w-full min-h-[100vh]">
          <OffersHeader data={offerData?.data} />
          <div>
            <OfferCard data={offerData?.data} />
          </div>
        </div>
      </>
    );
  } catch (error) {
    console.error("Error fetching data:", error);
    return <div>Error loading data...</div>;
  }
}
