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

  useEffect(() => {
    fetchData("/merchant/onboarding", setOnboardingData);
    fetchData("/merchant/categories", setCategoryData);
    fetchData("/merchant/cuisines", setCuisinesData);
    fetchData("/merchant/amenities", setAmenitiesData);
    fetchData("/dashboard/getAllCities", setCityData);
  }, []);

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

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className=" w-full grid grid-cols-12 bg-white text-black rela">
      {/* Left Sidebar Navigation */}
      <div className=" col-span-3 border-r  py-10 space-y-6 sticky">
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

      {/* Right Content Area */}
      <div className="col-span-9 hide-scrollbars h-[calc(100dvh-8rem)] w-full overflow-y-auto px-12 py-10 space-y-20">
        <div className=" px-12 py-10  space-y-20">
          <div id="restaurant-details">
            <RestaurantDetails
              onBoardingData={onboardingData}
              setOnboardingData={setOnboardingData}
              categoryData={categoryData?.categories}
              cuisinesData={cuisinesData?.cuisines}
            />
          </div>

          <div id="location">
            <LocationDetails
              cityData={cityData}
              onBoardingData={onboardingData}
              setOnboardingData={setOnboardingData}
            />
          </div>

          <div id="timings">
            <RestaurantTimings
              onboardingData={onboardingData}
              setOnboardingData={setOnboardingData}
            />
          </div>

          <div id="amenities">
            <Amenities
              onboardingData={onboardingData}
              setOnboardingData={setOnboardingData}
              amenitiesData={amenitiesData?.amenities}
            />
          </div>

          <div id="gallery">
            <GalleryUpload
              onboardingData={onboardingData}
              setOnboardingData={setOnboardingData}
            />
          </div>

          <div id="menu">
            <MenuUpload
              onboardingData={onboardingData}
              setOnboardingData={setOnboardingData}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
