"use client";
import React, { useState } from "react";
import { Input } from "antd";

const Amenities = ({ onboardingData, setOnboardingData }) => {
  // fallback empty arrays if missing
  const allAmenities = onboardingData?.amenities || [];
  const selectedAmenities = onboardingData?.selectedAmenities || [];

  const [adding, setAdding] = useState(false);
  const [newAmenity, setNewAmenity] = useState("");

  // Toggle select/deselect an amenity
  const toggleAmenity = (item) => {
    const isSelected = selectedAmenities.includes(item);
    const updatedSelected = isSelected
      ? selectedAmenities.filter((a) => a !== item)
      : [...selectedAmenities, item];

    setOnboardingData((prev) => ({
      ...prev,
      selectedAmenities: updatedSelected,
    }));
  };

  // Handle adding a new amenity from input
  const handleAddAmenity = () => {
    const value = newAmenity.trim();
    if (!value) return;

    // Add to amenities list if not present
    const updatedAmenities = allAmenities.includes(value)
      ? allAmenities
      : [...allAmenities, value];

    // Add to selected amenities if not already selected
    const updatedSelected = selectedAmenities.includes(value)
      ? selectedAmenities
      : [...selectedAmenities, value];

    setOnboardingData((prev) => ({
      ...prev,
      amenities: updatedAmenities,
      selectedAmenities: updatedSelected,
    }));

    // Reset input
    setNewAmenity("");
    setAdding(false);
  };

  return (
    <div className="flex flex-wrap gap-2">
      {/* Render existing amenities if any */}
      {allAmenities.length > 0 &&
        allAmenities.map((item) => {
          const selected = selectedAmenities.includes(item);
          return (
            <div
              key={item}
              className={`px-4 py-1 rounded-xl text-[14px] font-medium cursor-pointer flex items-center gap-2 border ${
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

      {/* Always show the + Add input or button */}
      {adding ? (
        <Input
          autoFocus
          value={newAmenity}
          onChange={(e) => setNewAmenity(e.target.value)}
          onPressEnter={handleAddAmenity}
          onBlur={() => setAdding(false)}
          placeholder="Enter amenity"
          className="w-[140px] h-[32px] text-[14px] font-medium rounded-xl"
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
