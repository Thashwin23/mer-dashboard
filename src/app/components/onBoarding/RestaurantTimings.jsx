"use client";
import React, { useEffect, useState } from "react";
import { Switch, TimePicker } from "antd";
import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";

dayjs.extend(customParseFormat);

const ALL_DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const RestaurantTimings = ({ onboardingData, setOnboardingData }) => {
  const [hoursData, setHoursData] = useState({});

  // Initialize hoursData with all days
  useEffect(() => {
    const initial = {};
    ALL_DAYS.forEach((day) => {
      // Find data for this day if exists in onboardingData.timings.duration
      const foundDay = onboardingData?.timings?.duration?.find(
        (d) => d.day === day
      );

      initial[day] = {
        enabled:
          foundDay && foundDay.opensAt && foundDay.openTill ? true : false,
        from: foundDay?.opensAt || null,
        to: foundDay?.openTill || null,
      };
    });

    setHoursData(initial);
  }, [onboardingData]);

  const updateParentState = (updatedData) => {
    const duration = ALL_DAYS.map((day) => {
      const data = updatedData[day];
      return {
        day,
        opensAt: data.enabled ? data.from : null,
        openTill: data.enabled ? data.to : null,
      };
    });

    setOnboardingData((prev) => ({
      ...prev,
      timings: {
        ...prev.timings,
        duration,
      },
    }));
  };

  const handleToggle = (day) => {
    setHoursData((prev) => {
      const isEnabled = !prev[day]?.enabled;
      const updated = {
        ...prev,
        [day]: {
          enabled: isEnabled,
          from: isEnabled ? "09:00 AM" : null,
          to: isEnabled ? "05:00 PM" : null,
        },
      };
      updateParentState(updated);
      return updated;
    });
  };

  const handleTimeChange = (day, key, value) => {
    const formatted = value ? dayjs(value).format("hh:mm A") : null;
    setHoursData((prev) => {
      const updated = {
        ...prev,
        [day]: {
          ...prev[day],
          [key]: formatted,
        },
      };
      updateParentState(updated);
      return updated;
    });
  };

  return (
    <div className="grid gap-3">
      {ALL_DAYS.map((day) => {
        const { enabled, from, to } = hoursData[day] || {
          enabled: false,
          from: null,
          to: null,
        };
        return (
          <div key={day} className="flex items-center gap-4">
            <Switch
              checked={enabled}
              onChange={() => handleToggle(day)}
              className={enabled ? "!bg-[#36bc69]" : "!bg-[#b8b8b8]"}
            />
            <span
              className={`text-[16px] font-medium w-[80px] ${
                enabled ? "text-[#121613]" : "text-[#c2c2c2]"
              }`}
            >
              {day}
            </span>

            <div className="flex items-center gap-2">
              <span className="text-[#999]">From</span>
              <TimePicker
                value={from ? dayjs(from, "hh:mm A") : null}
                format="hh:mm A"
                use12Hours
                disabled={!enabled}
                onChange={(value) => handleTimeChange(day, "from", value)}
                className="rounded-xl border !h-[40px]"
              />
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[#999]">To</span>
              <TimePicker
                value={to ? dayjs(to, "hh:mm A") : null}
                format="hh:mm A"
                use12Hours
                disabled={!enabled}
                onChange={(value) => handleTimeChange(day, "to", value)}
                className="rounded-xl border !h-[40px]"
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default RestaurantTimings;
