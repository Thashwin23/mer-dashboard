"use client";
import React, { useEffect, useState } from "react";
import { Switch, TimePicker } from "antd";
import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";

dayjs.extend(customParseFormat);

const RestaurantTimings = ({ onboardingData, setOnboardingData }) => {
  const [hoursData, setHoursData] = useState({});

  useEffect(() => {
    const initial = {};
    onboardingData?.timings?.duration?.forEach((entry) => {
      const { day, opensAt, openTill } = entry;
      const isEnabled = opensAt && openTill;
      initial[day] = {
        enabled: isEnabled,
        from: opensAt || null,
        to: openTill || null,
      };
    });
    setHoursData(initial);
  }, [onboardingData]);

  const handleToggle = (day) => {
    setHoursData((prev) => {
      const updated = {
        ...prev,
        [day]: {
          ...prev[day],
          enabled: !prev[day].enabled,
          from: !prev[day].enabled ? "09:00 AM" : null,
          to: !prev[day].enabled ? "05:00 PM" : null,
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

  const updateParentState = (updatedData) => {
    const duration = Object.entries(updatedData).map(([day, data]) => ({
      day,
      opensAt: data.enabled ? data.from : null,
      openTill: data.enabled ? data.to : null,
    }));

    setOnboardingData((prev) => ({
      ...prev,
      timings: {
        ...prev.timings,
        duration,
      },
    }));
  };

  return (
    <div className="grid gap-3">
      {Object.entries(hoursData).map(([day, { enabled, from, to }]) => (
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
      ))}
    </div>
  );
};

export default RestaurantTimings;
