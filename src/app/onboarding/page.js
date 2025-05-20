"use client";

import React, { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "antd";
import { ArrowLeft } from "iconsax-reactjs";
import RestaurantDetails from "../components/onBoarding/RestaurantDetails";
import LocationDetails from "../components/onBoarding/LocationDetails";
import RestaurantTimings from "../components/onBoarding/RestaurantTimings";
import GalleryUpload from "../components/onBoarding/Gallery";
import Amenities from "../components/onBoarding/Amenities";
import MenuUpload from "../components/onBoarding/MenuUpload";
import Step1 from "../components/onBoarding/steps/step1";
import Step2 from "../components/onBoarding/steps/step2";
import Step3 from "../components/onBoarding/steps/step3";
import Step4 from "../components/onBoarding/steps/step4";
import Step5 from "../components/onBoarding/steps/step5";
import Step6 from "../components/onBoarding/steps/step6";

export default function OnboardingPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const step = parseInt(searchParams.get("step")) || 1;

  const [restaurantData, setRestaurantData] = useState({
    name: "",
    images: [],
    menu: [],
    timings: { duration: [] },
    city: "",
    latLong: [],
    cuisines: [],
    landline: "",
    address: "",
    category: "",
    amenities: [],
  });

  useEffect(() => {
    console.log(step);
    if (step == 2) {
      setRestaurantData({
        name: "",
        images: [],
        menu: [],
        timings: { duration: [] },
        city: "i A, HHDH",
        latLong: [],
        cuisines: [],
        landline: "",
        address: "",
        category: "",
        amenities: [],
      });
    }
  }, [step]);

  useEffect(() => {
    console.log(restaurantData);
  }, [restaurantData]);

  const updateStep = (newStep) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("step", newStep);
    router.push(`/onboarding?${params.toString()}`);
  };

  const handleNext = () => {
    if (step < 6) updateStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) updateStep(step - 1);
  };

  return (
    <div className="flex w-[70rem] h-[38rem] bg-[#fff] rounded-2xl shadow-sm p-2">
      <div className="w-full">
        <div className="bg-[#fff] w-[29rem] px-20 pt-4">
          <div className="text-[#858585] font-bold text-[16px]">
            Step {step} / 6
          </div>

          {step === 1 && <Step1 />}
          {step === 2 && <Step2 />}
          {step === 3 && <Step3 />}
          {step === 4 && <Step4 />}
          {step === 5 && <Step5 />}
          {step === 6 && <Step6 />}
        </div>
      </div>

      <div className="w-[40rem] flex-shrink-0 p-3 pb-0 pb- px-10 flex flex-col h-full overflow-y-auto relative">
        <div>
          {step === 1 && (
            <RestaurantDetails
              restaurantData={restaurantData}
              setRestaurantData={setRestaurantData}
            />
          )}
          {step === 2 && (
            <LocationDetails
              restaurantData={restaurantData}
              setRestaurantData={setRestaurantData}
            />
          )}
          {step === 3 && (
            <RestaurantTimings
              restaurantData={restaurantData}
              setRestaurantData={setRestaurantData}
            />
          )}
          {step === 4 && (
            <Amenities
              restaurantData={restaurantData}
              setRestaurantData={setRestaurantData}
            />
          )}
          {step === 5 && (
            <MenuUpload
              restaurantData={restaurantData}
              setRestaurantData={setRestaurantData}
            />
          )}
          {step === 6 && (
            <GalleryUpload
              restaurantData={restaurantData}
              setRestaurantData={setRestaurantData}
            />
          )}
        </div>

        <div className="px-12 pb-6 pt-2 pr-3 mt-[3rem] flex justify-between items-center w-full text-[#747474] font-semibold bg-[#fff] sticky bottom-0 right-0">
          <span
            onClick={handleBack}
            className={`flex mt-2 gap-2 cursor-pointer ${
              step === 1 ? "opacity-50 pointer-events-none" : ""
            }`}
          >
            <ArrowLeft variant="Linear" size="16" />
            <span className="mb-1">Back</span>
          </span>
          <span className=" cursor-pointer">Skip</span>
          <Button
            type="primary"
            className="h-[2.84rem] w-[9.5rem] rounded-2xl"
            onClick={handleNext}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
