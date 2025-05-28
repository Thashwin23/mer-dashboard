"use client";
import React, { useState, useEffect } from "react";
import { Input } from "antd";

const Amenities = ({ onboardingData, setOnboardingData }) => {
  const allAmenities = onboardingData?.amenities || [];
  const selectedAmenities = onboardingData?.selectedAmenities || [];

  const [adding, setAdding] = useState(false);
  const [newAmenity, setNewAmenity] = useState("");

  // Select all amenities initially if none selected
  useEffect(() => {
    if (
      onboardingData?.amenities?.length &&
      (!onboardingData.selectedAmenities ||
        onboardingData.selectedAmenities.length === 0)
    ) {
      setOnboardingData((prev) => ({
        ...prev,
        selectedAmenities: prev.amenities,
      }));
    }
  }, []);

  const toggleAmenity = (item) => {
    let updatedSelected;
    if (selectedAmenities.includes(item)) {
      updatedSelected = selectedAmenities.filter((a) => a !== item);
    } else {
      updatedSelected = [...selectedAmenities, item];
    }

    setOnboardingData((prev) => ({
      ...prev,
      selectedAmenities: updatedSelected,
    }));
  };

  const handleAddAmenity = () => {
    if (!newAmenity.trim()) return;

    const value = newAmenity.trim();

    if (!allAmenities.includes(value)) {
      setOnboardingData((prev) => ({
        ...prev,
        amenities: [...(prev.amenities || []), value],
        selectedAmenities: [...(prev.selectedAmenities || []), value],
      }));
    } else if (!selectedAmenities.includes(value)) {
      setOnboardingData((prev) => ({
        ...prev,
        selectedAmenities: [...(prev.selectedAmenities || []), value],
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
          className="px-4 py-1 rounded-xl text-[14px] font-medium cursor-pointer bg-[#F5F5F5] text-black"
        >
          + Add
        </div>
      )}
    </div>
  );
};

export default Amenities;
