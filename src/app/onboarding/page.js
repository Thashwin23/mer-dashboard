"use client";
import React, { useState } from "react";
import { Button } from "antd";
import { ArrowLeft } from "iconsax-reactjs";
import RestaurantDetails from "../components/onBoarding/RestaurantDetails";
import Step1 from "../components/onBoarding/steps/step1";
import Step2 from "../components/onBoarding/steps/step2";
import Step3 from "../components/onBoarding/steps/step3";
import Step4 from "../components/onBoarding/steps/step4";
import Step5 from "../components/onBoarding/steps/step5";
import Step6 from "../components/onBoarding/steps/step6";

export default function OnboardingPage() {
  const [step, setStep] = useState(1); // Manual step control

  const handleNext = () => {
    if (step < 6) setStep((prev) => prev + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep((prev) => prev - 1);
  };

  return (
    <div className="flex w-[70rem] h-[38rem] bg-[#fff] rounded-2xl shadow-sm p-2">
      <div className="w-full">
        <div className="bg-[#fff] w-[29rem] px-20 pt-4">
          <div className="text-[#858585] font-bold text-[16px]">
            Step {step} / 6
          </div>

          {/* Step 1 Title Section */}
          {step === 1 && <Step1 />}
          {step === 2 && <Step2 />}
          {step === 3 && <Step3 />}
          {step === 4 && <Step4 />}
          {step === 5 && <Step5 />}
          {step === 6 && <Step6 />}

          {/* Future: Add other step titles here */}
        </div>
      </div>

      <div className="w-[40rem] flex-shrink-0 p-3 px-10 flex flex-col relative">
        <div>
          {/* Step 1 Content Section */}
          {step === 1 && <RestaurantDetails />}
          {/* Future: Add other step components here */}
        </div>

        {/* Navigation Buttons */}
        <div className="px-12 pb-6 pr-3 mt-[3rem] flex justify-between w-full text-[#747474] font-semibold absolute bottom-0 right-0">
          <span
            onClick={handleBack}
            className={`flex mt-2 gap-2 cursor-pointer ${
              step === 1 ? "opacity-50 pointer-events-none" : ""
            }`}
          >
            <ArrowLeft className="mt-1" variant="Linear" size="16" />
            <span>Back</span>
          </span>
          <span className="mt-2 cursor-pointer">Skip</span>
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
