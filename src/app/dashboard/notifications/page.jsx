"use client";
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
        <div className="mt-3 h-48 w-full bg-gradient-to-r from-[#0D5428] to-[#151515] rounded-xl flex items-center justify-between px-6 relative overflow-hidden">
          {/* Left content */}
          <div className="text-white max-w-md">
            <h2 className="text-lg font-semibold">
              Stay Engaged with Your Customers
            </h2>
            <p className="mt-1 text-sm text-gray-200">
              Keep your customers engaged with timely updates, offers, and
              announcements.
            </p>
            <button className="mt-4 px-4 py-2 bg-white text-black text-sm font-medium rounded-lg shadow hover:bg-gray-100">
              Create Notification
            </button>
          </div>

          {/* Right SVG placeholder */}
          <img
            src="/assests/Pushnotifications.svg"
            alt="Notifications"
            className="w-18 h-18 absolute right-0 object-fill p-4"
          />
        </div>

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
