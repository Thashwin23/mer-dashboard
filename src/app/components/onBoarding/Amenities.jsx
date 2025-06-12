"use client";
import React, { useState } from "react";
import { Input } from "antd";

const Amenities = ({ onboardingData, setOnboardingData, amenitiesData }) => {
  const selectedAmenities = onboardingData?.amenities || [];

  const [adding, setAdding] = useState(false);
  const [newAmenity, setNewAmenity] = useState("");
  const [customAmenities, setCustomAmenities] = useState([]); // Keep track of added ones

  // All displayable amenities = predefined + custom
  const allAmenities = Array.from(
    new Set([...(amenitiesData || []), ...customAmenities])
  );

  const toggleAmenity = (item) => {
    const isSelected = selectedAmenities.includes(item);
    const updated = isSelected
      ? selectedAmenities.filter((a) => a !== item)
      : [...selectedAmenities, item];

    setOnboardingData((prev) => ({
      ...prev,
      amenities: updated,
    }));
  };

  const handleAddAmenity = () => {
    const value = newAmenity.trim();
    if (!value) return;

    // Add to customAmenities if not present
    setCustomAmenities((prev) =>
      prev.includes(value) ? prev : [...prev, value]
    );

    // Select it by default
    if (!selectedAmenities.includes(value)) {
      setOnboardingData((prev) => ({
        ...prev,
        amenities: [...selectedAmenities, value],
      }));
    }

    setNewAmenity("");
    setAdding(false);
  };

  return (
    <div className="flex flex-wrap gap-2">
      {allAmenities.map((item) => {
        const selected = selectedAmenities.includes(item);
        return (
          <div
            key={item}
            className={`px-3 py-2 rounded-lg text-[14px] font-medium cursor-pointer flex items-center gap-2 border ${
              selected
                ? "bg-[#D2F4DD] text-[#28C76F] border-transparent"
                : "bg-white text-black border-[#E0E0E0]"
            }`}
            onClick={() => toggleAmenity(item)}
          >
            {item}
            {selected && (
              <span
                onClick={(e) => {
                  e.stopPropagation();
                  toggleAmenity(item);
                }}
                className="ml-1 text-[#28C76F] font-bold cursor-pointer"
              >
                ×
              </span>
            )}
          </div>
        );
      })}

      {adding ? (
        <Input
          autoFocus
          value={newAmenity}
          onChange={(e) => {
            if (e.target.value.length <= 20) {
              setNewAmenity(e.target.value);
            }
          }}
          onPressEnter={handleAddAmenity}
          onBlur={() => setAdding(false)}
          placeholder="Enter amenity"
          className="w-[140px] h-[2.4rem] text-[14px] font-medium rounded-lg"
        />
      ) : (
        <div
          onClick={() => setAdding(true)}
          className="px-4 py-1 rounded-xl text-[14px] font-medium cursor-pointer bg-[#F5F5F5] text-black border border-gray-300"
          style={{
            minWidth: "60px",
            minHeight: "32px",
            display: "flex",
            alignItems: "center",
            borderRadius: "8px",
            justifyContent: "center",
          }}
        >
          + Add
        </div>
      )}
    </div>
  );
};

export default Amenities;
