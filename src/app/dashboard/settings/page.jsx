"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Spin } from "antd";

export default function SettingsRedirect() {
  const router = useRouter();

  useEffect(() => {
    // delay slightly or just trigger redirect
    const timer = setTimeout(() => {
      router.replace("/dashboard/settings/restaurant");
    }, 500); // optional delay

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="h-screen w-screen flex items-center justify-center bg-white">
      <Spin size="large" />
    </div>
  );
}
