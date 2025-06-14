// components/DashboardLayout.jsx
import CustomerHeader from "@/app/components/dashboard/home/Customers/header";
import { serverApi } from "@/app/helpers/ServerApi";
import CustomerTable from "@/app/components/dashboard/home/Customers/customerTable";

export const dynamic = "force-dynamic";
export default async function CustomersLayout() {
  const api = serverApi();
  const [CustomerData] = await Promise.all([api.get("/dashboard/customers")]);

  return (
    <>
      <div className="bg-[#f9f9f9] w-full min-h-[100vh]">
        <CustomerHeader
          totalCustomers={CustomerData?.data?.length}
          // totalOffers={CustomerData?.data?.length}
        />
        <div>
          <CustomerTable data={CustomerData?.data} />
        </div>
      </div>
    </>
  );
}
