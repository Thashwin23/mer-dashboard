"use client";
import clientApi from "@/app/helpers/ClientApi";
import { handleApiError } from "@/app/helpers/ErrorHandling";
import SliderWithValueBox from "@/app/ui/Slider";
import { CloseOutlined } from "@ant-design/icons";
import {
  Button,
  Checkbox,
  DatePicker,
  Drawer,
  Form,
  Input,
  message,
  Radio,
  Select,
  Switch,
  TimePicker,
} from "antd";
import dayjs from "dayjs";
import { Calendar } from "iconsax-react";
import { ArrowCircleDown } from "iconsax-reactjs";
import { useEffect, useState } from "react";

export default function CreateOfferDrawer({ fetchOfferData, open, onClose }) {
  const days = ["Mon", "Tue", "Wed", "Thur", "Fri", "Sat", "Sun"];

  const labelStyle = "font-medium text-[#121613] text-[16px]";
  const inputStyle =
    "font-medium text-[#858585] text-[16px] border-[#e6e6e6] h-[2.5rem] rounded-lg";

  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    budget: "",
    offerCode: "",
    offerType: "", // percentage or amount
    isPercent: true,
    discAmount: "",
    minAmount: "",
    code: "",
    maxOffer: "",
    // code: "",
    activeDays: [],
    validFrom: null,
    validTo: null,
    activeHours: { from: null, to: null },
    firstTimeCustomerOnly: false,
    isActive: false,
    usageRestrictionsEnabled: true, // controls isActive
    timesPerUser: "yes",
    timesRedeemable: 6,
    terms: "",
  });

  const setNullFields = () => {
    setFormData([]);
  };

  useEffect(() => {
    const { durationEnabled, validFrom, validTo, isActive } = formData;

    let newIsActive = false;
    if (durationEnabled && validFrom && validTo) {
      const today = dayjs().startOf("day");
      const start = dayjs(validFrom).startOf("day");
      const end = dayjs(validTo).startOf("day");

      // inclusive: today >= start && today <= end
      newIsActive = !today.isBefore(start, "day") && !today.isAfter(end, "day");
    }

    // only update state if changed (avoids extra rerenders)
    if (newIsActive !== isActive) {
      setFormData((prev) => ({ ...prev, isActive: newIsActive }));
    }
  }, [formData.durationEnabled, formData.validFrom, formData.validTo]);

  const handleCreateOffer = async () => {
    setLoading(true);

    // Prepare final data (adjust keys/naming as per your form)
    const updatedFormData = {
      ...formData,
      discAmount: Number(formData.discAmount),
      timesPerUser: formData.firstTimeCustomerOnly ? 1 : formData.timesPerUser,
      terms: formData.terms
        ? formData.terms
            .split(",") // split at commas
            .map((t) => t.trim()) // trim whitespace
            .filter(Boolean) // remove empty strings
        : [],
    };

    try {
      const response = await clientApi.post(
        "/offer/add-offer",
        updatedFormData
      );
      message.success(response?.data?.message);
      // Optionally do something with response
      fetchOfferData();
      onClose(); // close drawer/modal after success
    } catch (error) {
      handleApiError(error);
    } finally {
      setLoading(false);
    }
  };

  // update formData helper
  const handleChange = (key, value) => {
    setFormData((prev) => {
      let updated = { ...prev, [key]: value };

      // Special validation for discAmount if offerType is percentage
      if (key === "discAmount" && prev.offerType === "percentage") {
        if (value === "") {
          updated[key] = "";
        } else {
          let num = Number(value);
          if (num > 100) num = 100;
          if (num < 0) num = 0;
          updated[key] = num.toString();
        }
        return updated;
      }

      if (key === "firstTimeCustomerOnly" && value === true) {
        updated.timesPerUser = 1;
      }

      return updated;
    });
  };

  // toggle day selection
  const toggleDay = (day) => {
    const updatedDays = formData.activeDays.includes(day)
      ? formData.activeDays.filter((d) => d !== day)
      : [...formData.activeDays, day];
    handleChange("activeDays", updatedDays);
  };

  return (
    <Drawer
      title={
        <div className="w-full text-center font-semibold text-[18px]">
          Create offer
        </div>
      }
      placement="right"
      onClose={() => {
        onClose();
        setNullFields();
      }}
      open={open}
      closeIcon={<CloseOutlined style={{ fontSize: "16px", color: "#444" }} />}
      classNames={{ wrapper: "!w-fit" }}
    >
      <div className="relative">
        {/* logic not fully completed */}
        {/* <div className="fixed left-[10vw] top-[100px]w-[250px] flex gap-5 flex-col">
          <div className=" bg-white border border-gray-300 rounded-xl p-3 w-full flex flex-col gap-2">
            <span>{formData.offerCode?.toUpperCase()}</span>
            <span>
              Get{" "}
              {formData.offerType == "percentage"
                ? formData.discAmount + "%"
                : "$" + formData.discAmount}{" "}
              off upto ${formData.maxOffer} on min. purchase of{" "}
              {formData.minAmount}
            </span>
          </div>
          <div className=" bg-white border border-gray-300 rounded-xl p-3 w-full flex flex-col">
            <span>Estimated Offer Value:</span>
            <span>
              {formData.offerType == "percentage"
                ? parseFloat(formData.maxOffer * formData.timesRedeemable)
                : formData.discAmount * formData.timesRedeemable}
            </span>
          </div>
        </div> */}
        <div className=" w-[28rem] justify-center flex flex-col items-center  mx-3 ">
          <Form layout="vertical" className="flex flex-col gap-[1.5rem]">
            {/* Budget */}
            <div>
              {/* <Form.Item label={<span className={labelStyle}>Budget</span>}>
                <Input
                  prefix="$"
                  placeholder="Enter your budget"
                  className={inputStyle}
                  value={formData.budget}
                  onChange={(e) => handleChange("budget", e.target.value)}
                />
              </Form.Item> */}

              {/* Offer Code */}
              {/* <Form.Item label={<span className={labelStyle}>Offer Code</span>}>
                <Input
                  value={formData.offerCode?.toUpperCase() || ""}
                  placeholder="Offer code"
                  className={inputStyle}
                  onChange={(e) =>
                    handleChange("offerCode", e.target.value.toUpperCase())
                  }
                />
              </Form.Item> */}
            </div>

            {/* Offer Type */}
            <div>
              <p className="font-bold text-[#969D99] text-[19px] ">
                Offer & Eligibility
              </p>

              <div className="border rounded-lg px-4 py-2 mt-3">
                 <Form.Item
    label={<span className={labelStyle}>Offer Headline</span>}
  >
    <Input
      placeholder='e.g., "Free Dessert"'
      className={inputStyle}
      value={formData.offerHeadline}
      onChange={(e) =>
        handleChange("offerHeadline", e.target.value)
      }
      // maxLength={50}
      // showCount
    />
  </Form.Item>
                {/* <Form.Item
                  label={<span className={labelStyle}>Offer Type</span>}
                >
                  <div className="flex gap-2 px-2 ">
                    {[
                      { label: "Percentage Discount", value: "percentage" },
                      { label: "Amount Discount", value: "amount" },
                    ].map((option) => {
                      const isSelected = formData.offerType === option.value;
                      return (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => {
                            handleChange("offerType", option.value);
                            handleChange(
                              "isPercent",
                              option.value === "percentage"
                            );
                            handleChange("discAmount", ""); // reset discount amount on type change
                          }}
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
                </Form.Item> */}

                {/* Discount Input */}
                {/* {formData.offerType === "percentage" ? (
                  <div className="grid grid-cols-2 gap-2">
                    <Form.Item
                      label={<span className={labelStyle}>Percentage</span>}
                    >
                      <Input
                        suffix="%"
                        placeholder="Enter percentage"
                        className={inputStyle}
                        value={formData.discAmount}
                        onChange={(e) =>
                          handleChange("discAmount", e.target.value)
                        }
                      />
                    </Form.Item>
                    {/* Max discount */}
                    {/* <Form.Item
                      label={<span className={labelStyle}>Max discount</span>}
                    >
                      <Input
                        prefix="$"
                        placeholder="Enter maximum discount amount"
                        className={inputStyle}
                        value={formData.maxOffer}
                        onChange={(e) =>
                          handleChange("maxOffer", e.target.value)
                        }
                      />
                    </Form.Item>
                  </div>
                ) : (
                  <Form.Item
                    label={<span className={labelStyle}>Flat Amount</span>}
                  >
                    <Input
                      prefix="$"
                      placeholder="Enter flat discount amount"
                      className={inputStyle}
                      value={formData.discAmount}
                      onChange={(e) =>
                        handleChange("discAmount", e.target.value)
                      }
                    />
                  </Form.Item>
                )}  */}

                {/* Minimum Amount */}
                {/* <Form.Item
                  label={
                    <span className={labelStyle}>Minimum purchase Amount</span>
                  }
                >
                  <Input
                    prefix="$"
                    placeholder="Enter minimum purchase amount"
                    className={inputStyle}
                    value={formData.minAmount}
                    onChange={(e) => handleChange("minAmount", e.target.value)}
                  />
                </Form.Item> */}
              </div>
            </div>
            <div>
              <Form.Item>
                <div className="flex items-center gap-2 mb-2">
                  <Switch
                    checked={formData.durationEnabled}
                    onChange={(checked) =>
                      setFormData((prev) => ({
                        ...prev,
                        durationEnabled: checked,
                        validFrom: checked ? prev.validFrom : null,
                        validTo: checked ? prev.validTo : null,
                      }))
                    }
                  />

                  <span className="text-sm font-medium text-black">
                    Duration
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {/* Valid From */}
                  <div className="flex items-center border rounded-xl px-3 !h-[40px] w-full">
                    <span className={`  text-sm text-[#999] mr-2`}>From</span>
                    <DatePicker
                      bordered={false}
                      suffixIcon={<Calendar variant="Linear" size={20} />}
                      className="w-full"
                      format="MMM D, YYYY"
                      disabledDate={(current) => {
                        // Disable all dates before today
                        return current && current < dayjs().startOf("day");
                      }}
                      disabled={!formData.durationEnabled}
                      value={
                        formData.validFrom ? dayjs(formData.validFrom) : null
                      }
                      onChange={(date) =>
                        setFormData((prev) => ({
                          ...prev,
                          validFrom: date
                            ? dayjs(date).format("YYYY-MM-DD")
                            : null,
                        }))
                      }
                    />
                  </div>

                  {/* Valid To */}
                  <div className="flex items-center border rounded-xl px-3 !h-[40px] w-full">
                    <span className="text-sm text-[#999] mr-2">To</span>
                    <DatePicker
                      bordered={false}
                      suffixIcon={<Calendar variant="Linear" size={20} />}
                      className="w-full"
                      format="MMM D, YYYY"
                      disabledDate={(current) => {
                        // Disable all dates before today
                        return current && current < dayjs().startOf("day");
                      }}
                      disabled={!formData.durationEnabled}
                      value={formData.validTo ? dayjs(formData.validTo) : null}
                      onChange={(date) =>
                        setFormData((prev) => ({
                          ...prev,
                          validTo: date
                            ? dayjs(date).format("YYYY-MM-DD")
                            : null,
                        }))
                      }
                    />
                  </div>
                </div>
              </Form.Item>
            </div>

            <div>
              <p className="font-bold text-[#969D99] text-[20px] mb-2 ">
                Offer Validity
              </p>
              <div className="border p-3  rounded-lg font-medium  ">
                <div className="flex gap-2 flex-wrap ">
                  {days.map((day) => (
                    <Button
                      key={day}
                      onClick={() => toggleDay(day)}
                      className={` ${
                        formData.activeDays?.includes(day)
                          ? "bg-[#c2ead1]  text-black"
                          : "text-black bg-[fff]"
                      } rounded-lg px-3  hover:!text-black `}
                    >
                      {day}
                    </Button>
                  ))}
                </div>

                {/* Active Hours */}
                {/* <Form.Item>
                  <div className="flex items-center gap-2 mb-2">
                    <Switch
                      checked={formData?.activeHours?.enabled}
                      onChange={(val) => {
                        setFormData((prev) => ({
                          ...prev,
                          activeHours: {
                            enabled: val,
                            from: val ? prev.activeHours.from : null,
                            to: val ? prev.activeHours.to : null,
                          },
                        }));
                      }}
                    />
                    <span className="text-sm font-medium text-black">
                      Active hours
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {/* From */}
                {/* <div className="flex items-center border rounded-xl px-3 !h-[40px] w-full">
                      <span className="text-sm text-[#999] mr-2">From</span>
                      <TimePicker
                        bordered={false}
                        use12Hours
                        format="hh:mm A"
                        className="w-full"
                        disabled={!formData?.activeHours?.enabled ?? false}
                        value={
                          formData?.activeHours?.from
                            ? dayjs(formData?.activeHours?.from, "hh:mm A")
                            : null
                        }
                        onChange={(value) =>
                          setFormData((prev) => ({
                            ...prev,
                            activeHours: {
                              ...prev.activeHours,
                              from: value ? value.format("hh:mm A") : null,
                            },
                          }))
                        }
                      />
                    </div> */}

                {/* To */}
                {/* <div className="flex items-center border rounded-xl px-3 !h-[40px] w-full">
                      <span className="text-sm text-[#999] mr-2">To</span>
                      <TimePicker
                        bordered={false}
                        use12Hours
                        format="hh:mm A"
                        className="w-full"
                        disabled={!formData?.activeHours?.enabled}
                        value={
                          formData?.activeHours?.to
                            ? dayjs(formData?.activeHours?.to, "hh:mm A")
                            : null
                        }
                        onChange={(value) =>
                          setFormData((prev) => ({
                            ...prev,
                            activeHours: {
                              ...prev.activeHours,
                              to: value ? value.format("hh:mm A") : null,
                            },
                          }))
                        }
                      />
                    </div> */}
                {/* </div> */}
                {/* </Form.Item>  */}
              </div>
            </div>

            {/* user segment */}
            <div className="flex flex-col gap-2">
            <p className="font-bold text-[#969D99] text-[20px] mb-2 ">
                User Segment
              </p>
                <div className="border p-3  rounded-lg font-medium  "> <Radio.Group
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    userSegment: e.target.value,
                  }))
                }
                value={formData?.userSegment}
              >
                <div className="flex gap-6 items-center">
                  <Radio value="everyone">Everyone</Radio>
                  <Radio value="vips">VIPs</Radio>
                  <Radio value="winback">Win-Back</Radio>
                </div>
              </Radio.Group>
              </div>
              </div>

            {/* Usage Restrictions */}
            <div>
              <span className="font-bold text-[#969D99] text-[19px]  ">
                Usage Restrictions
              </span>
              <div className="border px-3 pt-5 rounded-xl mt-2 ">
                {/* <div className="flex items-center gap-2 mb-3">
                  {/* <Switch
                    size="medium"
                    checked={formData?.firstTimeCustomerOnly}
                    onChange={(val) =>
                      handleChange("firstTimeCustomerOnly", val)
                    }
                  />
                  <span className="text-[#000]  font-medium">
                    First time Customers only
                  </span> */}
                {/* </div>  */}

                <Form.Item
                  label={
                    <span className="font-medium text-black text-[13px]">
                      One-time use only?
                    </span>
                  }
                >
                  <Checkbox
                    checked={formData?.timesPerUser}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        timesPerUser: e.target.checked, // true = yes, false = no
                      }))
                    }
                  >
                    Yes
                  </Checkbox>
                </Form.Item>

                {/* <Form.Item
                  label={
                    <span className="font-medium text-black text-[13px]">
                      Times per Customer
                    </span>
                  }
                >
                  <SliderWithValueBox
                    value={formData?.timesPerUser}
                    onChange={(value) => handleChange("timesPerUser", value)}
                    min={1}
                    max={10}
                    disabled={formData?.firstTimeCustomerOnly}
                  />
                </Form.Item> */}

                {/* <Form.Item
                  label={
                    <span className="font-medium text-black text-[13px]">
                      Total allowed redemptions
                    </span>
                  }
                >
                  <SliderWithValueBox
                    min={1}
                    max={20}
                    value={formData?.timesRedeemable}
                    onChange={(val) => handleChange("timesRedeemable", val)}
                  />
                </Form.Item> */}
              </div>
            </div>

            {/* Terms */}
            <Form.Item
              label={<span className={labelStyle}>Terms and Conditions</span>}
            >
              <Input.TextArea
                rows={4}
                placeholder="Enter terms separated by commas"
                style={{ resize: "none" }}
                value={formData?.terms}
                onChange={(e) => handleChange("terms", e.target.value)}
              />
            </Form.Item>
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
              onClick={handleCreateOffer}
            >
              Create Offer
            </Button>
          </div>
        </div>
      </div>
    </Drawer>
  );
}
