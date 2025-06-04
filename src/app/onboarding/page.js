"use client";

import React, { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button, message } from "antd";
import { ArrowLeft2 } from "iconsax-reactjs";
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
import clientApi from "../helpers/ClientApi";
import { handleApiError } from "../helpers/ErrorHandling";
import clearCachesByServerAction from "../helpers/RefreshPage";

export default function OnboardingPage() {
  const router = useRouter();

  const [onboardingData, setOnboardingData] = useState(null);
  const [categoryData, setCategoryData] = useState(null);
  const [cuisinesData, setCuisinesData] = useState(null);
  const searchParams = useSearchParams();
  console.log(onboardingData, "onboardingData");

  const step = parseInt(searchParams.get("step")) || 1;

  // ✅ Fetch onboarding data from API on mount
  useEffect(() => {
    const fetchOnboardingData = async () => {
      try {
        const response = await clientApi.get("/merchant/onboarding"); // Adjust path if needed
        setOnboardingData(response.data);
      } catch (error) {
        handleApiError(error);
      }
    };

    fetchOnboardingData();
  }, []);

  useEffect(() => {
    const fetchCategoryData = async () => {
      try {
        const response = await clientApi.get("/merchant/categories"); // Adjust path if needed
        setCategoryData(response.data);
      } catch (error) {
        handleApiError(error);
      }
    };

    fetchCategoryData();
  }, []);

  useEffect(() => {
    const fetchCuisinesData = async () => {
      try {
        const response = await clientApi.get("/merchant/cuisines"); // Adjust path if needed
        setCuisinesData(response.data);
      } catch (error) {
        handleApiError(error);
      }
    };

    fetchCuisinesData();
  }, []);

  useEffect(() => {
    const fetchOnboardingData = async () => {
      try {
        const response = await clientApi.get("/merchant/onboarding"); // Adjust path if needed
        setOnboardingData(response.data);
      } catch (error) {
        handleApiError(error);
      }
    };

    fetchOnboardingData();
  }, []);

  const handleSave = async () => {
    try {
      const res = await clientApi.put("/merchant/onboarding", onboardingData);
      if (step === 6) {
        message.success(res?.data?.message);
      }
      router.push("/dashboard/home");
    } catch (error) {
      console.log(error, "rreeee");
      handleApiError(error);
    }
  };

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

  const handleSaveThenNext = () => {
    handleSave().then(() => {
      handleNext();
      clearCachesByServerAction("/onboarding");
    });
  };

  return (
    <div className="flex w-[70rem] h-[38rem] bg-[#fff] rounded-2xl shadow-sm p-2 relative">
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

      <div className="w-[40rem] flex-shrink-0 p-3 pb-[5rem] px-14 flex flex-col h-full overflow-y-auto">
        <div>
          {step === 1 && (
            <RestaurantDetails
              onBoardingData={onboardingData}
              setOnboardingData={setOnboardingData}
              categoryData={categoryData?.categories}
              cuisinesData={cuisinesData?.cuisines}
            />
          )}
          {step === 2 && (
            <LocationDetails
              onBoardingData={onboardingData}
              setOnboardingData={setOnboardingData}
            />
          )}
          {step === 3 && (
            <RestaurantTimings
              onboardingData={onboardingData}
              setOnboardingData={setOnboardingData}
            />
          )}
          {step === 4 && (
            <Amenities
              onboardingData={onboardingData}
              setOnboardingData={setOnboardingData}
            />
          )}
          {step === 5 && (
            <MenuUpload
              onboardingData={onboardingData}
              setOnboardingData={setOnboardingData}
            />
          )}
          {step === 6 && (
            <GalleryUpload
              onboardingData={onboardingData}
              setOnboardingData={setOnboardingData}
            />
          )}
        </div>
      </div>

      <div className="px-12 pb-6 pt-2 mt-[3rem] flex justify-between items-center w-[40rem] text-[#747474] font-semibold bg-[#fff] absolute bottom-0 right-0">
        <div
          onClick={handleBack}
          className={`flex gap-1 items-center justify-center cursor-pointer ${
            step === 1 ? "invisible" : ""
          }`}
        >
          <ArrowLeft2 variant="Linear" size="14" />
          <span>Back</span>
        </div>
        <span
          className={`cursor-pointer ${
            step === 5 || step === 6 ? "visible" : "invisible"
          }`}
        >
          Skip
        </span>
        {step === 6 ? (
          <Button
            type="primary"
            className="h-[2.84rem] w-[9.5rem] rounded-2xl"
            onClick={handleSave}
          >
            Save
          </Button>
        ) : (
          <Button
            type="primary"
            className="h-[2.84rem] w-[9.5rem] rounded-2xl"
            onClick={handleSaveThenNext}
          >
            Next
          </Button>
        )}
      </div>
    </div>
  );
}
