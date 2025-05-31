"use client";
import React, { useEffect, useState } from "react";
import { Input, Select, Checkbox, Form } from "antd";

const { Option } = Select;

const RestaurantDetails = ({
  onBoardingData,
  setOnboardingData,
  categoryData,
  cuisinesData,
}) => {
  const [categoryOptions, setCategoryOptions] = useState([]);
  const [cuisineOptions, setCuisineOptions] = useState([]);
  console.log(onBoardingData, "onboardingData");
  useEffect(() => {
    setCategoryOptions(categoryData || []);

    const onboardingCuisines = Array.isArray(onBoardingData?.cuisines)
      ? onBoardingData.cuisines
      : [];

    const combinedCuisines = Array.from(
      new Set([...(cuisinesData || []), ...onboardingCuisines])
    );

    setCuisineOptions(combinedCuisines);

    if (!Array.isArray(onBoardingData?.cuisines)) {
      setOnboardingData((prev) => ({
        ...prev,
        cuisines: [],
      }));
    }

    if (!Array.isArray(onBoardingData?.category)) {
      setOnboardingData((prev) => ({
        ...prev,
        category: [],
      }));
    }
  }, [categoryData, cuisinesData]);

  const handleChange = (key, value) => {
    setOnboardingData((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleCuisineToggle = (cuisine) => {
    const selected = Array.isArray(onBoardingData?.cuisines)
      ? onBoardingData.cuisines
      : [];

    const isSelected = selected.includes(cuisine);
    const updatedCuisines = isSelected
      ? selected.filter((c) => c !== cuisine)
      : [...selected, cuisine];

    setOnboardingData((prev) => ({
      ...prev,
      cuisines: updatedCuisines,
    }));
  };

  const handleCategorySelect = (selectedIds) => {
    console.log("Selected Id:", selectedIds);

    console.log(
      "I am category",
      selectedIds.map((item) => {
        return {
          _id: item,
          catName: categoryData.filter((item) => item._id == item)[0],
        };
      })
    );
    // Store only the _id array to onboardingData
    setOnboardingData((prev) => ({
      ...prev,
      category: selectedIds.map((item) => {
        return {
          _id: item,
          catName: categoryData.filter((item) => item._id == item)[0],
        };
      }),
    }));
  };

  const selectedCategoryIds = Array.isArray(onBoardingData?.category)
    ? onBoardingData.category
    : [];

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
          value={onBoardingData?.name || ""}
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
          value={onBoardingData?.landline || ""}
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
          showSearch
          optionFilterProp="children"
          value={onBoardingData?.category?.map((item) => item._id)}
          onChange={handleCategorySelect}
          placeholder="Multi-select Dropdown"
          className="font-medium text-[#858585] h-[3.2rem] text-[16px]"
        >
          {(categoryOptions || []).map((cat) => (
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
        {(cuisineOptions || []).map((cuisine) => (
          <Checkbox
            key={cuisine}
            checked={
              Array.isArray(onBoardingData?.cuisines) &&
              onBoardingData.cuisines.includes(cuisine)
            }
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
