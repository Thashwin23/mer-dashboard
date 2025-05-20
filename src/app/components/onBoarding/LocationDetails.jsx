"use client";
import React from "react";
import { Form, Input } from "antd";

const LocationDetails = ({ restaurantData, setRestaurantData }) => {
  const handleChange = (key, value) => {
    setRestaurantData((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <Form layout="vertical">
      {/* Landmark / Area Reference */}
      <Form.Item
        label={
          <span className="font-medium text-[#121613] text-[16px]">
            Landmark / Area Reference
          </span>
        }
        name="landmark"
      >
        <Input
          placeholder="Search for Landmark / Area Reference"
          value={restaurantData.landmark}
          onChange={(e) => handleChange("landmark", e.target.value)}
          className="font-medium text-[#858585] text-[16px] border border-[#e6e6e6] h-[3.2rem] rounded-xl"
        />
      </Form.Item>

      {/* Map Placeholder (for your screenshot) */}
      <div className="w-full h-48 rounded-xl overflow-hidden border border-[#e6e6e6] mb-4">
        {/* Replace this with actual map logic */}
        <img
          src="/placeholder-map.png"
          alt="Map"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Precise Address */}
      <Form.Item
        label={
          <span className="font-medium text-[#121613] text-[16px]">
            Precise Address
          </span>
        }
        name="preciseAddress"
      >
        <Input.TextArea
          placeholder="Enter a Precise Address"
          value={restaurantData.preciseAddress}
          onChange={(e) => handleChange("preciseAddress", e.target.value)}
          rows={4}
          className="font-medium text-[#858585] text-[16px] border border-[#e6e6e6] rounded-xl"
        />
      </Form.Item>
    </Form>
  );
};

export default LocationDetails;
