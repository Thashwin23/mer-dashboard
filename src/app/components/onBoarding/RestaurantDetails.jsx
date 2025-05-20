"use client";
import React from "react";
import { Input, Select, Checkbox, Form } from "antd";

const { Option } = Select;

const RestaurantDetails = ({ restaurantData, setRestaurantData }) => {
  const categories = ["Cafe", "Fine Dining", "Fast Food"];
  const cuisines = ["Pure-veg", "Indian"];

  const handleChange = (key, value) => {
    setRestaurantData((prev) => ({ ...prev, [key]: value }));
  };

  const handleCuisineToggle = (cuisine) => {
    const updatedCuisines = restaurantData.cuisines.includes(cuisine)
      ? restaurantData.cuisines.filter((c) => c !== cuisine)
      : [...restaurantData.cuisines, cuisine];
    setRestaurantData((prev) => ({ ...prev, cuisines: updatedCuisines }));
  };

  return (
    <>
      <Form layout="vertical">
        <Form.Item
          label={
            <span className="font-medium text-[#121613] text-[16px]">
              Restaurant Name
            </span>
          }
          name="restaurantName"
        >
          <Input
            value={restaurantData.name}
            onChange={(e) => handleChange("name", e.target.value)}
            placeholder="Enter Restaurant Name"
            className="font-medium text-[#858585] text-[16px] border-color-[#e6e6e6] border-1 h-[3.2rem] rounded-xl"
          />
        </Form.Item>

        <Form.Item
          label={
            <span className="font-medium text-[#121613] text-[16px]">
              Land-line Number
              <span className="ml-1 text-[16px] text-[#858585]">
                (Optional)
              </span>
            </span>
          }
          name="landline"
        >
          <Input
            value={restaurantData.landline}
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
          name="category"
        >
          <Select
            mode="multiple"
            value={restaurantData.category || []}
            onChange={(value) => handleChange("category", value)}
            placeholder="Multi-select Dropdown"
            dropdownClassName="custom-select-dropdown"
            className="font-medium text-[#858585] text-[16px] rounded-xl"
          >
            {categories.map((category) => (
              <Option
                key={category}
                value={category}
                className="font-medium text-[#151515] text-[16px]"
              >
                {category}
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
          {cuisines.map((cuisine) => (
            <Checkbox
              key={cuisine}
              checked={restaurantData.cuisines.includes(cuisine)}
              onChange={() => handleCuisineToggle(cuisine)}
              className="font-medium text-[#151515] text-[16px] p-1 flex mb-2 border-b-2"
            >
              {cuisine}
            </Checkbox>
          ))}
        </Form.Item>
      </Form>
      <Form layout="vertical">
        <Form.Item
          label={
            <span className="font-medium text-[#121613] text-[16px]">
              Restaurant Name
            </span>
          }
          name="restaurantName"
        >
          <Input
            value={restaurantData.name}
            onChange={(e) => handleChange("name", e.target.value)}
            placeholder="Enter Restaurant Name"
            className="font-medium text-[#858585] text-[16px] border-color-[#e6e6e6] border-1 h-[3.2rem] rounded-xl"
          />
        </Form.Item>

        <Form.Item
          label={
            <span className="font-medium text-[#121613] text-[16px]">
              Land-line Number
              <span className="ml-1 text-[16px] text-[#858585]">
                (Optional)
              </span>
            </span>
          }
          name="landline"
        >
          <Input
            value={restaurantData.landline}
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
          name="category"
        >
          <Select
            mode="multiple"
            value={restaurantData.category || []}
            onChange={(value) => handleChange("category", value)}
            placeholder="Multi-select Dropdown"
            dropdownClassName="custom-select-dropdown"
            className="font-medium text-[#858585] text-[16px] rounded-xl"
          >
            {categories.map((category) => (
              <Option
                key={category}
                value={category}
                className="font-medium text-[#151515] text-[16px]"
              >
                {category}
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
          {cuisines.map((cuisine) => (
            <Checkbox
              key={cuisine}
              checked={restaurantData.cuisines.includes(cuisine)}
              onChange={() => handleCuisineToggle(cuisine)}
              className="font-medium text-[#151515] text-[16px] p-1 flex mb-2 border-b-2"
            >
              {cuisine}
            </Checkbox>
          ))}
        </Form.Item>
      </Form>
    </>
  );
};

export default RestaurantDetails;
