"use client";

import { Modal } from "antd";
import { useEffect, useState } from "react";
import { Notification as NotificationIcon } from "iconsax-react";

const AnnouncementNotifications = ({ visible, setVisible }) => {
  const [announcements, setAnnouncements] = useState([]);

  // Dummy data
  const dummyData = [
    {
      title: "Approved request of more offers",
      description:
        "You can add up to 12 exciting offers! Don’t miss this chance to showcase your best deals!",
    },
    {
      title: "Offer Extension",
      description:
        "Your store offer period has been extended until the end of this month.",
    },
    {
      title: "New Feature Released",
      description:
        "You can now track your offer analytics in real time. Check it out in your dashboard.",
    },
  ];

  useEffect(() => {
    // Simulate API fetch
    setTimeout(() => {
      setAnnouncements(dummyData);
    }, 500);
  }, []);

  return (
    <Modal
      title={`Announcements (${announcements.length})`}
      open={visible}
      footer={null}
      style={{
        top: 80, // distance from the top (adjust as needed)
        margin: "0 auto", // centers horizontally
      }}
      centered={false}
      onCancel={() => setVisible(false)}
      width={450}
    >
      <div className="max-h-[48rem] overflow-y-auto">
        {announcements.map((item, idx) => (
          <div
            key={idx}
            className="flex items-start p-2 gap-4 border-b last:border-b-0"
          >
            <div className="w-9 h-9 bg-[#8c8c8c] p-2 rounded-[10px] flex items-center justify-center ">
              <NotificationIcon size="24" variant="Bold" color="#fff" />
            </div>
            <div className=" text-black">
              <div className="font-bold text-[14px] mb-1">{item.title}</div>
              <div className="text-[12px] text-[#4d4d4d] font-medium">
                {item.description}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Modal>
  );
};

export default AnnouncementNotifications;
