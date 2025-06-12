"use client";

import React, { useEffect, useRef, useState } from "react";
import PasswordChange from "@/app/components/dashboard/home/Settings/Account/resetPassword";
import AccountDeletion from "@/app/components/dashboard/home/Settings/Account/deleteAccount";

const sections = [
  { label: "Password", id: "password" },
  { label: "Delete Account", id: "delete" },
];

export default function AccountSettings() {
  const [activeSection, setActiveSection] = useState(null);
  const observer = useRef(null);

  useEffect(() => {
    const options = {
      root: null,
      rootMargin: "0px 0px -70% 0px", // Trigger when top of section is near top of viewport
      threshold: 0.1,
    };

    observer.current = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, options);

    sections.forEach((section) => {
      const el = document.getElementById(section.id);
      if (el) observer.current.observe(el);
    });

    return () => {
      if (observer.current) observer.current.disconnect();
    };
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="w-full grid grid-cols-12 bg-[#f9f9f9] text-black">
      {/* Sidebar */}
      <div className="col-span-3 border-r py-10 pl-52 space-y-6 sticky top-0 h-[calc(100dvh-8rem)] bg-[#f9f9f9]">
        {sections.map((section) => (
          <div
            key={section.id}
            onClick={() => scrollToSection(section.id)}
            className={`cursor-pointer font-medium hover:underline ${
              activeSection === section.id
                ? "text-[#36bc69]"
                : "text-gray-600 hover:text-[#36bc69]"
            }`}
          >
            {section.label}
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="col-span-9 hide-scrollbars bg-white h-[calc(100dvh-8rem)] overflow-y-auto px-24 space-y-20">
        <div id="password">
          <PasswordChange />
        </div>
        <div id="delete">
          <AccountDeletion />
        </div>
      </div>
    </div>
  );
}
