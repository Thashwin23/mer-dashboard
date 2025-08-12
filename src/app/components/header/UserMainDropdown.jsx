"use client";

import { useEffect, useRef, useState } from "react";
import { Logout, ArrowRight2 } from "iconsax-react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import { message } from "antd";
import { Monitor } from "iconsax-reactjs";

const UserMenuPanel = ({ onClose }) => {
  const panelRef = useRef();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  const handleShift = () => {
    router.push("/dashboard/settings");
  };

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (panelRef.current && !panelRef.current.contains(event.target)) {
        onClose?.();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose]);

  const handleLogout = () => {
    Cookies.remove("token");
    Cookies.remove("userid");
    message.success("Logout successful");
    router.push("/login");
    onClose?.();
  };

  if (!mounted) return null;

  return (
    <div
      ref={panelRef}
      className="w-[18rem] rounded-xl bg-white shadow-xl border border-gray-200 p-4"
    >
      <div className="flex items-center mb-3">
        <div className="w-10 h-10 bg-gray-200 rounded-[10px] flex items-center justify-center mr-3">
          <Monitor variant="Bold" color="#7e7e7e" />
        </div>
        <div
          onClick={handleShift}
          className="text-sm font-semibold text-black hover:underline cursor-pointer w-full"
        >
          My Account
        </div>
      </div>
      <div
        className="flex items-center justify-between pr-2 py-2 rounded-lg bg-[#fff0f0] border border-[#f3f3f3] text-[#eb2626] font-medium cursor-pointer hover:bg-red-100 transition"
        onClick={handleLogout}
      >
        <div className="flex items-start p-1 gap-2">
          <Logout size="24" variant="Bold" />
          Logout
        </div>
        <ArrowRight2 size="16" />
      </div>
    </div>
  );
};

export default UserMenuPanel;
