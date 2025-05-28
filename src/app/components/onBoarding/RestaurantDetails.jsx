"use client";
import React from "react";
import { Input, Select, Checkbox, Form } from "antd";

const { Option } = Select;

const RestaurantDetails = ({ onBoardingData, setOnboardingData }) => {
  if (!onBoardingData) return null;

  const handleChange = (key, value) => {
    setOnboardingData((prev) => ({ ...prev, [key]: value }));
  };

  const handleCuisineToggle = (cuisine) => {
    const current = onBoardingData.cuisines || [];
    const updated = current.includes(cuisine)
      ? current.filter((c) => c !== cuisine)
      : [...current, cuisine];
    setOnboardingData((prev) => ({ ...prev, cuisines: updated }));
  };

  // Dummy categories for now
  const categories = [
    { _id: "1", name: "Cafe" },
    { _id: "2", name: "Fine Dining" },
    { _id: "3", name: "Fast Food" },
  ];

  return (
    <Form layout="vertical">
      {/* Restaurant Name */}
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

      {/* Landline */}
      <Form.Item
        label={
          <span className="font-medium text-[#121613] text-[16px]">
            Land-line Number
            <span className="ml-1 text-[16px] text-[#858585]">(Optional)</span>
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

      {/* Category */}
      <Form.Item
        label={
          <span className="font-medium text-[#121613] text-[16px]">
            Category
          </span>
        }
      >
        <Select
          mode="multiple"
          value={
            Array.isArray(onBoardingData.category)
              ? onBoardingData.category
              : [onBoardingData.category]
          }
          onChange={(value) => handleChange("category", value)}
          placeholder="Multi-select Dropdown"
          className="font-medium text-[#858585] h-[3.2rem] text-[16px]"
        >
          {categories.map((category) => (
            <Option
              key={category._id}
              value={category._id}
              className="!font-medium !text-[#151515] !text-[16px]"
            >
              {category.name}
            </Option>
          ))}
        </Select>
      </Form.Item>

      {/* Cuisines */}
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
        {(onBoardingData.cuisines || []).map((cuisine) => (
          <Checkbox
            key={cuisine}
            checked={onBoardingData.cuisines?.includes(cuisine)}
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
