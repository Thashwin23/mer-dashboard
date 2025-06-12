// components/DashboardLayout.jsx
import CustomerHeader from "@/app/components/dashboard/home/Customers/header";
import { serverApi } from "@/app/helpers/ServerApi";
import CustomerTable from "@/app/components/dashboard/home/Customers/customerTable";

export const dynamic = "force-dynamic";
export default async function CreateOfferLayout() {
  try {
    const api = serverApi();
    const [CustomerData] = await Promise.all([api.get("/dashboard/customers")]);

    return (
      <>
        <div className="bg-[#f9f9f9] w-full min-h-[100vh]">
          <CustomerHeader totalCustomers={122} totalOffers={202} />
          <div>
            <CustomerTable data={CustomerData?.data} />
          </div>
        </div>
      </>
    );
  } catch (error) {
    console.error("Error fetching data:", error);
    return <div>Error loading data...</div>;
  }
}
