// components/DashboardLayout.jsx
import OffersHeader from "@/app/components/dashboard/home/Offers/header";
import serverApi from "@/app/helpers/ServerApi";

export default async function CreateOfferLayout() {
  try {
    const [overviewData] = await Promise.all([
      serverApi.get("dashboard/merchantDetails"),
    ]);

    return (
      <>
        <div className="bg-white w-full min-h-[100vh]">
          <OffersHeader />
        </div>
      </>
    );
  } catch (error) {
    console.error("Error fetching data:", error);
    return <div>Error loading data...</div>;
  }
}
