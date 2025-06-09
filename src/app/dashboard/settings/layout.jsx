"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";

const tabs = [
  { label: "RESTAURANT", path: "restaurant" },
  { label: "ACCOUNT", path: "account" },
  { label: "BILLING COUNTER", path: "billing" },
];

export default function SettingsLayout({ children }) {
  const pathname = usePathname();
  const currentTab = pathname.split("/")[3] || "restaurant";

  return (
    <div className=" bg-white text-black ">
      {/* Tabs Header */}
      <div className="flex space-x-10 bg-[#E4E4E4]  pt-8 px-10">
        {tabs.map((tab) => {
          const isActive = currentTab === tab.path;
          return (
            <Link
              key={tab.path}
              href={`/dashboard/settings/${tab.path}`}
              className={`pb-2 text-[12px] font-semibold transition-colors duration-200 ${
                isActive
                  ? "border-b-2 border-[#36BC69] text-[#36BC69]"
                  : "text-black"
              }`}
            >
              {tab.label}
            </Link>
          );
        })}
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto">{children}</div>
    </div>
  );
}
