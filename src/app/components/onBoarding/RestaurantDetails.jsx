"use client";
import React, { useEffect, useState } from "react";
import { Input, Select, Checkbox, Form } from "antd";

const { Option } = Select;

const dummyCategories = [
  { _id: "681d9cd4746549d2adc71353", catName: "Casual Cafes" },
  { _id: "681d9cd4746549d2adc71354", catName: "Fine Dining" },
  { _id: "681d9cd4746549d2adc71355", catName: "Fast Food" },
];

const dummyCuisines = ["Indian", "Chinese", "Italian", "Mexican", "Thai"];

const RestaurantDetails = ({ onBoardingData, setOnboardingData }) => {
  const [categoryOptions, setCategoryOptions] = useState([]);
  const [cuisineOptions, setCuisineOptions] = useState([]);

  useEffect(() => {
    setCategoryOptions(dummyCategories);

    // Combine dummyCuisines with any previously selected ones (to persist display options)
    const combinedCuisines = Array.from(
      new Set([...dummyCuisines, ...(onBoardingData?.cuisines || [])])
    );
    setCuisineOptions(combinedCuisines);

    // Ensure state doesn't auto-select cuisines
    if (!Array.isArray(onBoardingData?.cuisines)) {
      setOnboardingData((prev) => ({
        ...prev,
        cuisines: [], // ✅ no default selection
      }));
    }

    // Optionally reset category if needed (your logic sets it to empty)
    if (!Array.isArray(onBoardingData?.category)) {
      setOnboardingData((prev) => ({
        ...prev,
        category: [],
      }));
    }
  }, []);

  const handleChange = (key, value) => {
    setOnboardingData((prev) => ({ ...prev, [key]: value }));
  };

  const handleCuisineToggle = (cuisine) => {
    const isSelected = onBoardingData?.cuisines.includes(cuisine);
    const updatedCuisines = isSelected
      ? onBoardingData?.cuisines.filter((c) => c !== cuisine)
      : [...onBoardingData?.cuisines, cuisine];

    setOnboardingData((prev) => ({ ...prev, cuisines: updatedCuisines }));
  };

  if (!onBoardingData) return null;

  return (
    <Form layout="vertical">
      <Form.Item
        label={
          <span className="font-medium text-[#121613] text-[16px]">
            Restaurant Name
          </span>
        }
      >
        <Input
          value={onBoardingData.name || ""}
          onChange={(e) => handleChange("name", e.target.value)}
          placeholder="Enter Restaurant Name"
          className="font-medium text-[#858585] text-[16px] border-color-[#e6e6e6] border-1 h-[3.2rem] rounded-xl"
        />
      </Form.Item>

      <Form.Item
        label={
          <span className="font-medium text-[#121613] text-[16px]">
            Land-line Number{" "}
            <span className="ml-1 text-[#858585] text-[16px]">(Optional)</span>
          </span>
        }
      >
        <Input
          value={onBoardingData.landline || ""}
          onChange={(e) => handleChange("landline", e.target.value)}
          placeholder="Enter Land-line Number"
          className="font-medium text-[#858585] text-[16px] border-color-[#e6e6e6] border-1 h-[3.2rem] rounded-xl"
        />
      </Form.Item>

      <Form.Item
        label={
          <span className="font-medium text-[#121613] text-[16px]">
            Category
          </span>
        }
      >
        <Select
          mode="multiple"
          value={onBoardingData.category || []}
          onChange={(value) => handleChange("category", value)}
          placeholder="Multi-select Dropdown"
          className="font-medium text-[#858585] h-[3.2rem] text-[16px]"
        >
          {categoryOptions.map((cat) => (
            <Option
              key={cat._id}
              value={cat._id}
              className="!font-medium !text-[#151515] !text-[16px]"
            >
              {cat.catName}
            </Option>
          ))}
        </Select>
      </Form.Item>

      <Form.Item
        label={
          <span className="font-medium text-[#121613] text-[16px]">
            Cuisines
          </span>
        }
      >
        <p className="font-medium text-[#858585] text-[16px] mb-1">
          Select the Cuisines your restaurant serves
        </p>
        {cuisineOptions.map((cuisine) => (
          <Checkbox
            key={cuisine}
            checked={onBoardingData.cuisines.includes(cuisine)}
            onChange={() => handleCuisineToggle(cuisine)}
            className="font-medium text-[#151515] text-[16px] p-1 flex mb-2 border-b-2"
          >
            {cuisine}
          </Checkbox>
        ))}
      </Form.Item>
    </Form>
  );
};

export default RestaurantDetails;
