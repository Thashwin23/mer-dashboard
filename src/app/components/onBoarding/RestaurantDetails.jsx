"use client";
import React, { useState } from "react";
import { Input, Select, Checkbox, Form } from "antd";

const { Option } = Select;

const RestaurantDetails = () => {
  const [categories] = useState(["Cafe", "Fine Dining", "Fast Food"]);
  const [cuisines] = useState(["Pure-veg", "Indian"]);

  return (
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
          placeholder="Enter Restaurant Name"
          className="font-medium text-[#858585] text-[16px] border-color-[#e6e6e6] border-1 h-[3.2rem] rounded-xl"
        />
      </Form.Item>

      <Form.Item
        label={
          <span className="font-medium text-[#121613] text-[16px]">
            Land-line Number
            <span className="ml-1 text-[16px] text-[#858585]">
              {"(Optional)"}
            </span>
          </span>
        }
        name="landline"
        className="font-medium text-[#121613] text-[16px]"
      >
        <Input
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
        className="font-medium text-[#121613] text-[16px]"
      >
        <Select
          mode="multiple"
          placeholder="Multi-select Dropdown"
          dropdownClassName="custom-select-dropdown" // this applies to the dropdown
          className="font-medium text-[#858585] text-[16px] h-[3.2rem] rounded-xl"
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
        className="font-medium text-[#121613] text-[16px]"
      >
        <p className="font-medium text-[#858585] text-[16px] mb-1">
          Select the Cuisines your restaurant serves
        </p>
        {cuisines.map((cuisine) => (
          <Checkbox
            key={cuisine}
            className="font-medium text-[#151515] text-[16px] p-1 flex mb-2 border-b-2 "
          >
            {cuisine}
          </Checkbox>
        ))}
      </Form.Item>
    </Form>
  );
};

export default RestaurantDetails;
