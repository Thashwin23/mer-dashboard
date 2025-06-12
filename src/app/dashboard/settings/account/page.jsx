"use client";

import React from "react";
import PasswordChange from "@/app/components/dashboard/home/Settings/Account/resetPassword";
import AccountDeletion from "@/app/components/dashboard/home/Settings/Account/deleteAccount";

const sections = [
  { label: "Password", id: "password" },
  { label: "Delete Account", id: "delete-account" },
];

export default function AccountSettings() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="w-full grid grid-cols-12 bg-white text-black">
      <div className="col-span-3 border-r py-10 bg-[#f9f9f9] space-y-6 sticky bg-">
        {sections.map((section) => (
          <div
            key={section.id}
            onClick={() => scrollToSection(section.id)}
            className="cursor-pointer font-medium text-gray-600 hover:text-green-600"
          >
            {section.label}
          </div>
        ))}
      </div>

      <div className="col-span-9 hide-scrollbars h-[calc(100dvh-8rem)] overflow-y-auto px-12 py-10 space-y-20">
        {/* Your other sections go here */}

        <PasswordChange />
        <AccountDeletion />
      </div>
    </div>
  );
}
