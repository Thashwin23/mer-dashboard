"use client";
import React, { useEffect, useState } from "react";
import CustomerHeader from "@/app/components/dashboard/home/Customers/header";
import clientApi from "@/app/helpers/ClientApi";
import CustomerTable from "@/app/components/dashboard/home/Customers/customerTable";
import { Button, Card, ConfigProvider, Spin } from "antd";

export const dynamic = "force-dynamic";

export default function CustomersLayout() {
  const [customerData, setCustomerData] = useState(null);
  const [loading, setLoading] = useState(false);
  const MAX_LIMIT = 3;

  useEffect(() => {
    const fetchCustomerData = async () => {
      setLoading(true);
      try {
        const response = await clientApi.get("/dashboard/customers");
        setCustomerData(response.data);
      } catch (error) {
        console.error("Failed to fetch customer data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCustomerData();
  }, []);
  console.log(customerData, "customerData");
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[100vh] bg-white">
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div className="bg-[#f9f9f9] w-full min-h-[100vh]">
      <CustomerHeader totalCustomers={customerData?.length} />

      {customerData?.length >= MAX_LIMIT && (
        <div className="w-[90%] flex items-center justify-between mx-auto bg-[#228347] text-white h-14 p-4 mt-4 py-8 rounded-lg">
          <p className="font-semibold text-base ">
            Notifications are limited on your current plan. Upgrade to our
            growth plan to create more.
          </p>

          <ConfigProvider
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
          </ConfigProvider>
        </div>
      )}

      {customerData?.length > 0 ? (
        <div>
          <CustomerTable data={customerData} count={MAX_LIMIT} />
        </div>
      ) : (
        <div className="w-full text-center text-gray-500 mt-4">
          No customer activity to display yet
        </div>
      )}
    </div>
  );
}
