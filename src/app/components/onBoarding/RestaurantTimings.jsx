"use client";
import React, { useState } from "react";
import { TimePicker, Switch } from "antd";
import dayjs from "dayjs";

const days = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const RestaurantTimings = () => {
  // Dummy initial data inside component for now
  const defaultHoursData = {
    Monday: { enabled: true, from: "9:00 am", to: "5:00 pm" },
    Tuesday: { enabled: false, from: "9:00 am", to: "5:00 pm" },
    Wednesday: { enabled: true, from: "10:00 am", to: "6:00 pm" },
    Thursday: { enabled: false, from: "9:00 am", to: "5:00 pm" },
    Friday: { enabled: true, from: "9:00 am", to: "7:00 pm" },
    Saturday: { enabled: false, from: "9:00 am", to: "5:00 pm" },
    Sunday: { enabled: false, from: "9:00 am", to: "5:00 pm" },
  };

  const [hoursData, setHoursData] = useState(defaultHoursData);

  const handleToggle = (day) => {
    setHoursData((prev) => ({
      ...prev,
      [day]: {
        ...prev[day],
        enabled: !prev[day].enabled,
      },
    }));
  };

  const handleTimeChange = (day, type, time) => {
    setHoursData((prev) => ({
      ...prev,
      [day]: {
        ...prev[day],
        [type]: time,
      },
    }));
  };

  const applyToAll = (day) => {
    const { from, to } = hoursData[day];
    const updated = {};
    days.forEach((d) => {
      updated[d] = { ...hoursData[d], from, to };
    });
    setHoursData(updated);
  };

  return (
    <div className="grid gap-3">
      {days.map((day) => {
        const { enabled, from, to } = hoursData[day];
        return (
          <div key={day} className="flex items-center gap-3">
            <Switch
              checked={enabled}
              onChange={() => handleToggle(day)}
              className="!bg-[#28C76F]"
            />
            <span
              className={`text-[16px] font-medium ${
                enabled ? "text-[#121613]" : "text-[#c2c2c2]"
              }`}
              style={{ width: "80px" }}
            >
              {day}
            </span>
            <TimePicker
              value={enabled ? dayjs(from, "h:mm a") : null}
              onChange={(value) =>
                handleTimeChange(day, "from", value?.format("h:mm a"))
              }
              disabled={!enabled}
              format="h:mm a"
              placeholder="From"
              className="rounded-xl border-[#e6e6e6] h-[3.2rem] w-[120px]"
            />
            <TimePicker
              value={enabled ? dayjs(to, "h:mm a") : null}
              onChange={(value) =>
                handleTimeChange(day, "to", value?.format("h:mm a"))
              }
              disabled={!enabled}
              format="h:mm a"
              placeholder="To"
              className="rounded-xl border-[#e6e6e6] h-[3.2rem] w-[120px]"
            />
            {day === "Tuesday" && (
              <button
                onClick={() => applyToAll(day)}
                className="text-[#28C76F] text-[14px] ml-2 underline"
              >
                Apply to all
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default RestaurantTimings;
