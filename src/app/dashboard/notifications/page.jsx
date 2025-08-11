"use client";
import PromoBanner from "@/app/components/Banner/Banner";
import NotificationTable from "@/app/components/dashboard/home/Notifications/notificationTable";
import NotificationOverview from "@/app/components/dashboard/home/Notifications/notificationsOverview";
import clientApi from "@/app/helpers/ClientApi";
import { Spin } from "antd";
import { useEffect, useState } from "react";

export const dynamic = "force-dynamic";

export default function CustomersLayout() {
  const [notificationsData, setNotificationsData] = useState(null);
  const [loading, setLoading] = useState(false);
  const MAX_LIMIT = 3;

  useEffect(() => {
    const fetchNotificationsData = async () => {
      setLoading(true);
      try {
        const response = await clientApi.get("/notifications/all");
        setNotificationsData(response.data);
      } catch (error) {
        console.error("Failed to fetch customer data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchNotificationsData();
  }, []);
  console.log(notificationsData, "loading");

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[100vh] bg-white">
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div className="bg-[#f9f9f9] w-full min-h-[91.5vh] flex flex-col justify-start items-center p-4">
      {/* {notificationsData?.length > 0 ? ( */}
      <div>
        <NotificationOverview data={notificationsData} />
        <PromoBanner
          title="Stay Engaged with Your Customers"
          description="Keep your customers engaged with timely updates, offers, and announcements."
          buttonText="Create Notification"
          buttonHref="/dashboard/customers"
          svgSrc="/assests/Pushnotifications.svg"
        />

        {/* Right SVG placeholder */}

        <NotificationTable notificationsData={notificationsData} />
      </div>
      {/* ) : (
      <div className="w-full text-center text-gray-500 mt-4">
        No customer activity to display yet
      </div>
      )} */}
    </div>
  );
}
