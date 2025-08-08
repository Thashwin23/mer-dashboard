"use client";
import NotificationTable from "@/app/components/dashboard/home/Notifications/notificationTable";
import clientApi from "@/app/helpers/ClientApi";
import { Spin } from "antd";
import { useEffect, useState } from "react";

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

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[100vh] bg-white">
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div className="bg-[#f9f9f9] w-full min-h-[100vh]">
      {/* {customerData?.length > 0 ? ( */}
      <div>
        <NotificationTable />
      </div>
      {/* ) : (
      <div className="w-full text-center text-gray-500 mt-4">
        No customer activity to display yet
      </div>
      )} */}
    </div>
  );
}
