"use client";
import {
  Drawer,
  Button,
  Input,
  DatePicker,
  TimePicker,
  Switch,
  Form,
  Segmented,
  Slider,
} from "antd";
import { useState } from "react";
import {
  CloseOutlined,
  PauseOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
import dayjs from "dayjs";
import { Pause, Trash } from "iconsax-reactjs";

const { RangePicker } = DatePicker;

export default function CreateOfferDrawer({ open, onClose }) {
  const [formData, setFormData] = useState({
    offerType: "percentage",
    activeDays: [],
    durationEnabled: true,
    timeEnabled: true,
    usageRestrictionsEnabled: true,
  });

  const handleChange = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const toggleDay = (day) => {
    const updatedDays = formData.activeDays.includes(day)
      ? formData.activeDays.filter((d) => d !== day)
      : [...formData.activeDays, day];
    handleChange("activeDays", updatedDays);
  };

  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  const labelStyle = "font-medium text-[#121613] text-[16px]";
  const inputStyle =
    "font-medium text-[#858585] text-[16px] border-[#e6e6e6] h-[2.5rem] rounded-xl";

  return (
    <Drawer
      title={
        <div className="w-full text-center font-semibold text-[18px]">
          Create offer
        </div>
      }
      placement="right"
      onClose={onClose}
      open={open}
      closeIcon={<CloseOutlined style={{ fontSize: "16px", color: "#444" }} />}
      extra={
        <div className="flex gap-2 justify-end items-center">
          <Button
            icon={<Pause variant="Bold" size={19} color="#ffbb00" />}
            style={{
              backgroundColor: "#FEF3D6",
              color: "#FFBB00",
              border: "none",
            }}
          >
            Pause offer
          </Button>
          <Button
            icon={<Trash variant="Bold" size={19} color="#CC0D0D" />}
            style={{
              backgroundColor: "#F6EBEB",
              color: "#CC0D0D",
              border: "none",
            }}
          >
            Delete offer
          </Button>
        </div>
      }
      classNames={{ wrapper: "!w-fit" }}
    >
      <div className=" w-[28rem] justify-center flex flex-col items-center mx-[2rem] ">
        <Form layout="vertical" className="flex flex-col gap-[2rem]">
          {/* Budget */}
          <div>
            <Form.Item label={<span className={labelStyle}>Budget</span>}>
              <Input
                prefix="$"
                placeholder="Enter your budget"
                className={inputStyle}
                onChange={(e) => handleChange("budget", e.target.value)}
              />
            </Form.Item>

            {/* Offer Code */}
            <Form.Item label={<span className={labelStyle}>Offer Code</span>}>
              <Input
                defaultValue="OFFER10"
                placeholder="Offer code"
                className={inputStyle}
                onChange={(e) => handleChange("offerCode", e.target.value)}
              />
            </Form.Item>
          </div>

          {/* Offer Type */}
          <div>
            <p className="font-bold text-[#969D99] text-[20px] ">
              Offer & Eligibility
            </p>
            <div className="border rounded-lg p-3">
              <Form.Item label={<span className={labelStyle}>Offer Type</span>}>
                <div className="flex gap-2">
                  {[
                    { label: "Percentage Discount", value: "percentage" },
                    { label: "Flat Discount", value: "flat" },
                  ].map((option) => {
                    const isSelected = formData.offerType === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => handleChange("offerType", option.value)}
                        className={`flex-1 rounded-lg h-[2.5rem] text-[16px] font-medium transition 
            ${
              isSelected
                ? "bg-green-600 text-white"
                : "bg-gray-100 text-gray-700"
            }`}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </Form.Item>
              {/* Discount Input */}
              {formData.offerType === "percentage" ? (
                <Form.Item
                  label={<span className={labelStyle}>Percentage</span>}
                >
                  <Input
                    suffix="%"
                    placeholder="Enter percentage"
                    className={inputStyle}
                    onChange={(e) => handleChange("percentage", e.target.value)}
                  />
                </Form.Item>
              ) : (
                <Form.Item
                  label={<span className={labelStyle}>Flat Amount</span>}
                >
                  <Input
                    prefix="$"
                    placeholder="Enter flat discount amount"
                    className={inputStyle}
                    onChange={(e) => handleChange("flatAmount", e.target.value)}
                  />
                </Form.Item>
              )}
              {/* Minimum Amount */}
              <Form.Item
                label={
                  <span className={labelStyle}>Minimum purchase Amount</span>
                }
              >
                <Input
                  prefix="$"
                  placeholder="Enter minimum purchase amount"
                  className={inputStyle}
                  onChange={(e) => handleChange("minAmount", e.target.value)}
                />
              </Form.Item>
              <Form.Item
                label={<span className={labelStyle}>Max discount</span>}
              >
                <Input
                  prefix="$"
                  placeholder="Enter maximum purchase amount"
                  className={inputStyle}
                  onChange={(e) => handleChange("minAmount", e.target.value)}
                />
              </Form.Item>
            </div>
          </div>
          <div>
            <p className="font-bold text-[#969D99] text-[20px] ">
              Offer Validity
            </p>
            <div className="border p-4 rounded-xl">
              <div className="flex gap-2 flex-wrap mb-4">
                {days.map((day) => (
                  <Button
                    key={day}
                    onClick={() => toggleDay(day)}
                    type={
                      formData.activeDays.includes(day) ? "primary" : "default"
                    }
                    className="rounded-full px-3"
                  >
                    {day}
                  </Button>
                ))}
              </div>

              {/* Duration */}
              <div className="flex items-center gap-2 mb-3">
                <Switch
                  checked={formData.durationEnabled}
                  onChange={(val) => handleChange("durationEnabled", val)}
                />
                <span className="text-[#121613] font-medium">Duration</span>
              </div>
              {formData.durationEnabled && (
                <RangePicker
                  className="w-full !h-[2.5rem] rounded-xl mb-4"
                  onChange={(dates) => handleChange("dateRange", dates)}
                />
              )}

              {/* Active Hours */}
              <div className="flex items-center gap-2 mb-3">
                <Switch
                  checked={formData.timeEnabled}
                  onChange={(val) => handleChange("timeEnabled", val)}
                />
                <span className="text-[#121613] font-medium">Active hours</span>
              </div>
              {formData.timeEnabled && (
                <TimePicker.RangePicker
                  format="HH:mm"
                  className="w-full !h-[2.5rem] rounded-xl"
                  onChange={(time) => handleChange("validTime", time)}
                />
              )}
            </div>
          </div>
          {/* Offer Validity */}

          {/* Usage Restrictions */}
          <div className="border p-4 rounded-xl">
            <div className="flex items-center gap-2 mb-3">
              <Switch
                checked={formData.usageRestrictionsEnabled}
                onChange={(val) =>
                  handleChange("usageRestrictionsEnabled", val)
                }
              />
              <span className="text-[#121613] font-medium">
                First time Customers only
              </span>
            </div>

            {formData.usageRestrictionsEnabled && (
              <>
                <p className="font-medium text-[#6b6b6b]">Times per customer</p>
                <Slider
                  min={1}
                  max={10}
                  onChange={(val) => handleChange("timesPerCustomer", val)}
                />
                <p className="font-medium text-[#6b6b6b] mt-4">
                  Total allowed redemptions
                </p>
                <Slider
                  min={1}
                  max={10}
                  onChange={(val) => handleChange("totalRedemptions", val)}
                />
              </>
            )}
          </div>

          {/* Terms and Conditions */}
          <Form.Item
            label={<span className={labelStyle}>Terms & Conditions</span>}
          >
            <Input.TextArea
              placeholder="Enter Terms & Conditions"
              style={{ resize: "none" }}
              rows={3}
              className="rounded-xl"
              onChange={(e) => handleChange("terms", e.target.value)}
            />
          </Form.Item>

          {/* Submit */}
        </Form>
        <div className="flex justify-between items-center gap-2 w-[27rem] p-2">
          <Button
            className="!bg-white !text-[#535353] !h-[2.5rem] !w-[7rem] !rounded-lg !font-medium"
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            className="!bg-[#151515] !text-white !h-[2.5rem] !rounded-lg !font-medium"
            onClick={() => console.log(formData)}
          >
            Create Offer
          </Button>
        </div>
      </div>
    </Drawer>
  );
}
