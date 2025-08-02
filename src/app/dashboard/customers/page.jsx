// components/DashboardLayout.jsx
import CustomerHeader from "@/app/components/dashboard/home/Customers/header";
import { serverApi } from "@/app/helpers/ServerApi";
import CustomerTable from "@/app/components/dashboard/home/Customers/customerTable";
import { Button, ConfigProvider } from "antd";

export const dynamic = "force-dynamic";
export default async function CustomersLayout() {
  const api = serverApi();
  const [CustomerData] = await Promise.all([api.get("/dashboard/customers")]);
  const MAX_LIMIT = 3;
  let length = 4;

  return (
    <>
      <div className="bg-[#f9f9f9] w-full min-h-[100vh]">
        <CustomerHeader totalCustomers={CustomerData?.data?.length} />
        {/* {CustomerData?.data?.length >= MAX_LIMIT && ( */}
        {length >= MAX_LIMIT && (
          <div className="w-[90%] flex items-center justify-between mx-auto bg-[#228347] text-white h-14 p-4 mt-4 py-8 rounded-lg">
            <p className="font-semibold text-base ">
              Notifications are limited on your current plan. Upgrade to our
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
          <CustomerTable data={CustomerData?.data} count={MAX_LIMIT} />
        </div>
      </div>
    </>
  );
}
