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
  const [applyToAll, setApplyToAll] = useState(false);

  // Initialize hoursData with all days from onboardingData
  useEffect(() => {
    const initial = {};
    ALL_DAYS.forEach((day) => {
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
    setApplyToAll(false); // reset on onboardingData change
  }, [onboardingData]);

  // When applyToAll toggled on, copy Monday's time to all days
  useEffect(() => {
    if (applyToAll && hoursData["Monday"]?.enabled) {
      const mondayTimes = hoursData["Monday"];
      const updated = {};
      ALL_DAYS.forEach((day) => {
        updated[day] = {
          enabled: true,
          from: mondayTimes.from,
          to: mondayTimes.to,
        };
      });
      setHoursData(updated);
      updateParentState(updated);
    }
    if (!applyToAll) {
      // when off, do nothing or maybe keep as is
    }
  }, [applyToAll]);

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
        ...prev?.timings,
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

      // If "Apply to All" is on and Monday changed, sync all days
      if (applyToAll && day === "Monday" && isEnabled) {
        ALL_DAYS.forEach((d) => {
          updated[d] = {
            enabled: true,
            from: updated["Monday"].from,
            to: updated["Monday"].to,
          };
        });
      }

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

      // If applyToAll and day is Monday, update all days times
      if (applyToAll && day === "Monday") {
        ALL_DAYS.forEach((d) => {
          updated[d] = {
            ...updated[d],
            from: key === "from" ? formatted : updated[d].from,
            to: key === "to" ? formatted : updated[d].to,
            enabled: true,
          };
        });
      }

      updateParentState(updated);
      return updated;
    });
  };

  // Custom TimePicker box styling with label inside
  const TimeInput = ({ label, value, disabled, onChange }) => {
    return (
      <div
        className={`flex items-center border rounded-xl px-3 m-1 !h-[40px] w-full ${
          disabled ? "bg-[#f0f0f0]" : "bg-white"
        }`}
      >
        <span
          className={`text-sm mr-2 ${disabled ? "text-[#999]" : "text-black"}`}
        >
          {label}
        </span>
        <TimePicker
          bordered={false}
          use12Hours
          format="hh:mm A"
          value={value}
          disabled={disabled}
          onChange={onChange}
          className="w-full"
        />
      </div>
    );
  };

  return (
    <div className="grid gap-3">
      {ALL_DAYS.map((day, i) => {
        const { enabled, from, to } = hoursData[day] || {
          enabled: false,
          from: null,
          to: null,
        };

        return (
          <React.Fragment key={day}>
            <div className="flex items-center gap-4">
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

              <div className="flex items-center gap-3 flex-1">
                <TimeInput
                  suffixIcon={null}
                  label="From"
                  value={from ? dayjs(from, "hh:mm A") : null}
                  disabled={!enabled}
                  onChange={(val) => handleTimeChange(day, "from", val)}
                />
                <TimeInput
                  label="To"
                  value={to ? dayjs(to, "hh:mm A") : null}
                  disabled={!enabled}
                  onChange={(val) => handleTimeChange(day, "to", val)}
                />
              </div>
            </div>

            {/* Insert Apply to All toggle right below Monday */}
            {day === "Monday" && (
              <div className="flex items-center  justify-end mr-1 pl-[70px]  cursor-pointer select-none">
                <span
                  onClick={() => setApplyToAll((prev) => !prev)}
                  className={`text-[14px] font-medium  text-[#36bc69] underline
                    
                  
                  `}
                >
                  Apply to All
                </span>
              </div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

export default RestaurantTimings;
