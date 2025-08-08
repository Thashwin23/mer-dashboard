"use client";

import React, { useEffect, useState } from "react";
import { Button, message } from "antd";
import RestaurantDetails from "@/app/components/onBoarding/RestaurantDetails";
import LocationDetails from "@/app/components/onBoarding/LocationDetails";
import RestaurantTimings from "@/app/components/onBoarding/RestaurantTimings";
import GalleryUpload from "@/app/components/onBoarding/Gallery";
import Amenities from "@/app/components/onBoarding/Amenities";
import MenuUpload from "@/app/components/onBoarding/MenuUpload";
import clientApi from "@/app/helpers/ClientApi";
import { handleApiError } from "@/app/helpers/ErrorHandling";
import fetchData from "@/app/helpers/fetchApiInClientSide";

const sections = [
  { label: "Restaurant details", id: "restaurant-details" },
  { label: "Location", id: "location" },
  { label: "Restaurant Timings", id: "timings" },
  { label: "Amenities", id: "amenities" },
  { label: "Gallery", id: "gallery" },
  { label: "Menu", id: "menu" },
];

export default function RestaurantSettings() {
  const [onboardingData, setOnboardingData] = useState(null);
  const [categoryData, setCategoryData] = useState(null);
  const [cuisinesData, setCuisinesData] = useState(null);
  const [amenitiesData, setAmenitiesData] = useState(null);
  const [cityData, setCityData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    fetchData("/merchant/onboarding", setOnboardingData);
    fetchData("/merchant/categories", setCategoryData);
    fetchData("/merchant/cuisines", setCuisinesData);
    fetchData("/merchant/amenities", setAmenitiesData);
    fetchData("/dashboard/getAllCities", setCityData);
  }, []);

  // Handle save
  const handleSave = async () => {
    setLoading(true);
    try {
      const res = await clientApi.put("/merchant/onboarding", onboardingData);
      message.success(res?.data?.message);
    } catch (error) {
      handleApiError(error);
    } finally {
      setLoading(false);
    }
  };

  // Scroll to section
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Track active section
  useEffect(() => {
    const handleScroll = () => {
      const offsets = sections.map((section) => {
        const el = document.getElementById(section.id);
        return {
          id: section.id,
          offset: el ? el.getBoundingClientRect().top : Infinity,
        };
      });

      const closest = offsets.reduce((prev, curr) => {
        return Math.abs(curr.offset) < Math.abs(prev.offset) ? curr : prev;
      });

      setActiveSection(closest.id);
    };

    const container = document.querySelector(".right-content-scroll");

    container?.addEventListener("scroll", handleScroll);
    return () => container?.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="w-full grid grid-cols-12 bg-[#f9f9f9] h-full text-black">
      {/* Sidebar */}
      <div className="col-span-3 border-r pl-48 py-10 space-y-6 sticky top-[5rem]">
        {sections.map((section) => (
          <div
            key={section.id}
            onClick={() => scrollToSection(section.id)}
            className={`cursor-pointer font-medium ${
              activeSection === section.id ? "text-[#36bc69] " : "text-gray-600"
            } hover:text-[#36bc69]`}
          >
            {section.label}
          </div>
        ))}
      </div>

      {/* Main content */}
      <div className="col-span-9 hide-scrollbars bg-white h-[calc(100dvh-8rem)] w-full overflow-y-auto px-12 py-10 space-y-20 right-content-scroll">
        <div className="px-12 max-w-[40rem] space-y-20">
          <div id="restaurant-details" className="mt-6">
            <div className="text-[24px] font-bold text-[#151515] mb-2">
              Restaurant details
            </div>
            <RestaurantDetails
              onBoardingData={onboardingData}
              setOnboardingData={setOnboardingData}
              categoryData={categoryData?.categories}
              cuisinesData={cuisinesData?.cuisines}
            />
          </div>

          <div id="location" className="mt-8">
            <div className="text-[24px] font-bold text-[#151515] mb-2">
              Location
            </div>
            <LocationDetails
              cityData={cityData}
              onBoardingData={onboardingData}
              setOnboardingData={setOnboardingData}
            />
          </div>

          <div id="timings" className="mt-6">
            <div className="text-[24px] font-bold text-[#151515] mb-2">
              Restaurant Timings
            </div>
            <RestaurantTimings
              onboardingData={onboardingData}
              setOnboardingData={setOnboardingData}
            />
          </div>

          <div id="amenities" className="mt-6 min-h-[10rem]">
            <div className="text-[24px] font-bold text-[#151515] mb-2">
              Amenities
            </div>
            <Amenities
              onboardingData={onboardingData}
              setOnboardingData={setOnboardingData}
              amenitiesData={amenitiesData?.amenities}
            />
          </div>

          <div id="gallery">
            <div className="text-[24px] font-bold text-[#151515] mb-2">
              Gallery
            </div>
            <GalleryUpload
              onboardingData={onboardingData}
              setOnboardingData={setOnboardingData}
            />
          </div>

          <div id="menu">
            <div className="text-[24px] font-bold text-[#151515] mb-2">
              Menu
            </div>
            <MenuUpload
              onboardingData={onboardingData}
              setOnboardingData={setOnboardingData}
            />
          </div>
          <div className="flex justify-end items-center gap-8">
            <div>Discard Changes</div>
            <Button
              type="primary"
              loading={loading}
              onClick={handleSave}
              className="!bg-[#36bc69] hover:!bg-[#2ca75b] !text-white !py-3 px-6 rounded-lg border-none"
            >
              Save Changes
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
