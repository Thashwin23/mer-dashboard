"use client";
import { CloseOutlined } from "@ant-design/icons";
import {
  Button,
  DatePicker,
  Drawer,
  Form,
  Input,
  message,
  Slider,
  Switch,
  TimePicker,
} from "antd";
import { CalendarCircle, Pause, Trash } from "iconsax-reactjs";
import { useEffect, useState } from "react";
import dayjs from "dayjs";
import clientApi from "@/app/helpers/ClientApi";
import { handleApiError } from "@/app/helpers/ErrorHandling";
import { Calendar } from "iconsax-react";
import SliderWithValueBox from "@/app/ui/Slider";

export default function EditOfferDrawer({ open, onClose }) {
  const data = [];
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    budget: "",
    offerCode: "",
    offerType: "", // percentage or amount
    isPercent: true,
    discAmount: "",
    minAmount: "",
    maxOffer: "",
    activeDays: [],
    validFrom: null,
    validTo: null,
    activeHours: { from: null, to: null },
    firstTimeCustomerOnly: false,
    usageRestrictionsEnabled: true, // controls isActive
    timesPerUser: 1,
    timesRedeemable: 1,
    terms: "",
  });

  // Assume `data` is your API response object
  useEffect(() => {
    if (!data) return;

    setFormData({
      budget: data?.budget || "",
      offerCode: data?.offerCode || "",
      offerType: data?.offerType || "percentage",
      isPercent: data?.isPercent ?? true,
      discAmount: data?.discAmount || "",
      minAmount: data?.minAmount || "",
      maxOffer: data?.maxOffer || "",
      activeDays: data?.activeDays || [],
      validFrom: data?.validFrom ? dayjs(data?.validFrom) : null,
      validTo: data?.validTo ? dayjs(data?.validTo) : null,
      activeHours: {
        from: data?.activeHours?.from || null,
        to: data?.activeHours?.to || null,
      },
      firstTimeCustomerOnly: data?.firstTimeCustomerOnly ?? false,
      usageRestrictionsEnabled:
        data?.hasOwnProperty("timesPerUser") ||
        data?.hasOwnProperty("timesRedeemable"),
      timesPerUser: data?.timesPerUser ?? 1,
      timesRedeemable: data?.timesRedeemable ?? 1,
      terms: Array.isArray(data?.terms) ? data.terms.join("\n") : "",
    });
  }, [data]);

  const handleCreateOffer = async () => {
    setLoading(true);

    // Prepare final data (adjust keys/naming as per your form)
    const finalData = {
      budget: Number(formData.budget),
      offerCode: formData.offerCode,
      offerType: formData.offerType,
      isPercent: formData.offerType === "percentage",
      discAmount: Number(formData.discAmount),
      minAmount: Number(formData.minAmount),
      maxOffer: Number(formData.maxOffer),
      activeDays: formData.activeDays,
      validFrom: formData.validFrom,
      validTo: formData.validTo,
      activeHours: formData.activeHours,
      firstTimeCustomerOnly: formData.firstTimeCustomerOnly,
      isActive: formData.usageRestrictionsEnabled,
      timesPerUser: formData.firstTimeCustomerOnly ? 1 : formData.timesPerUser,
      timesRedeemable: formData.timesRedeemable,
      terms: formData.terms
        ? formData.terms.split(",").map((t) => t.trim())
        : [],
    };
    console.log(finalData, "fffff");
    try {
      const response = await clientApi.post(
        `/offer/offers/${offerId}`,
        formData
      );
      message.success(response?.data?.message);
      // Optionally do something with response
      onClose(); // close drawer/modal after success
      setFormData({});
    } catch (error) {
      console.log(error, "error");
      handleApiError(error);
    } finally {
      setLoading(false);
    }
  };

  const days = ["Mon", "Tue", "Wed", "Thur", "Fri", "Sat", "Sun"];

  const labelStyle = "font-medium text-[#121613] text-[16px]";
  const inputStyle =
    "font-medium text-[#858585] text-[16px] border-[#e6e6e6] h-[2.5rem] rounded-lg";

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

      // Auto-calculate maxOffer based on budget and timesRedeemable
      if (key === "budget" || key === "timesRedeemable") {
        const budget = parseFloat(key === "budget" ? value : prev.budget);
        const redemptions = parseFloat(
          key === "timesRedeemable" ? value : prev.timesRedeemable
        );
        if (!isNaN(budget) && !isNaN(redemptions) && redemptions > 0) {
          updated.maxOffer = (budget / redemptions).toFixed(2);
        } else {
          updated.maxOffer = "";
        }
      }

      // Lock timesPerUser to 1 if firstTimeCustomerOnly is enabled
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
      onClose={onClose}
      open={open}
      closeIcon={<CloseOutlined style={{ fontSize: "16px", color: "#444" }} />}
      extra={
        <div className="flex gap-2 justify-end items-center ">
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
      classNames={{ wrapper: "!w-fit removeShadow", mask: " custom-mask" }}
    >
      <div className=" w-[27rem] justify-center flex flex-col items-center  mx-4 ">
        <Form layout="vertical" className="flex flex-col gap-[1.5rem]">
          {/* Budget */}
          <div>
            <Form.Item label={<span className={labelStyle}>Budget</span>}>
              <Input
                prefix="$"
                placeholder="Enter your budget"
                className={inputStyle}
                value={formData.budget}
                onChange={(e) => handleChange("budget", e.target.value)}
              />
            </Form.Item>

            {/* Offer Code */}
            <Form.Item label={<span className={labelStyle}>Offer Code</span>}>
              <Input
                value={formData.offerCode}
                placeholder="Offer code"
                className={inputStyle}
                onChange={(e) => handleChange("offerCode", e.target.value)}
              />
            </Form.Item>
          </div>

          {/* Offer Type */}
          <div>
            <p className="font-bold text-[#969D99] text-[19px] ">
              Offer & Eligibility
            </p>
            <div className="border rounded-lg px-4 mt-3">
              <Form.Item label={<span className={labelStyle}>Offer Type</span>}>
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
                    value={formData.discAmount}
                    onChange={(e) => handleChange("discAmount", e.target.value)}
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
                    value={formData.discAmount}
                    onChange={(e) => handleChange("discAmount", e.target.value)}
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
                  value={formData.minAmount}
                  onChange={(e) => handleChange("minAmount", e.target.value)}
                />
              </Form.Item>

              {/* Max discount */}
              <Form.Item
                label={<span className={labelStyle}>Max discount</span>}
              >
                <Input
                  prefix="$"
                  placeholder="Enter maximum discount amount"
                  className={inputStyle}
                  value={formData.maxOffer}
                  onChange={(e) => handleChange("maxOffer", e.target.value)}
                />
              </Form.Item>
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
                <span className="text-sm font-medium text-black">Duration</span>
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
                    disabled={!formData.durationEnabled}
                    value={formData.validTo ? dayjs(formData.validTo) : null}
                    onChange={(date) =>
                      setFormData((prev) => ({
                        ...prev,
                        validTo: date ? dayjs(date).format("YYYY-MM-DD") : null,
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
            <div className="border p-4 rounded-lg font-medium shadow-sm ">
              <div className="flex gap-2 flex-wrap mb-4">
                {days.map((day) => (
                  <Button
                    key={day}
                    onClick={() => toggleDay(day)}
                    className={` ${
                      formData.activeDays.includes(day)
                        ? "bg-[#c2ead1]  text-black"
                        : "text-black bg-[fff]"
                    } rounded-lg px-3  hover:!text-black `}
                  >
                    {day}
                  </Button>
                ))}
              </div>

              {/* Active Hours */}
              <Form.Item>
                <div className="flex items-center gap-2 mb-2">
                  <Switch
                    checked={formData.activeHours.enabled}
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
                  <div className="flex items-center border rounded-xl px-3 !h-[40px] w-full">
                    <span className="text-sm text-[#999] mr-2">From</span>
                    <TimePicker
                      bordered={false}
                      use12Hours
                      format="hh:mm A"
                      className="w-full"
                      disabled={!formData.activeHours.enabled}
                      value={
                        formData.activeHours.from
                          ? dayjs(formData.activeHours.from, "hh:mm A")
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
                  </div>

                  {/* To */}
                  <div className="flex items-center border rounded-xl px-3 !h-[40px] w-full">
                    <span className="text-sm text-[#999] mr-2">To</span>
                    <TimePicker
                      bordered={false}
                      use12Hours
                      format="hh:mm A"
                      className="w-full"
                      disabled={!formData.activeHours.enabled}
                      value={
                        formData.activeHours.to
                          ? dayjs(formData.activeHours.to, "hh:mm A")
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
                  </div>
                </div>
              </Form.Item>
            </div>
          </div>

          {/* Usage Restrictions */}
          <div>
            <span className="font-bold text-[#969D99] text-[19px]  ">
              Usage Restrictions
            </span>
            <div className="border px-3 pt-5 rounded-xl mt-2 ">
              <div className="flex items-center gap-2 mb-3">
                <Switch
                  size="medium"
                  checked={formData.firstTimeCustomerOnly}
                  onChange={(val) => handleChange("firstTimeCustomerOnly", val)}
                />
                <span className="text-[#000]  font-medium">
                  First time Customers only
                </span>
              </div>

              <Form.Item
                label={
                  <span className="font-medium text-black text-[13px]">
                    Times per Customer
                  </span>
                }
              >
                <SliderWithValueBox
                  value={formData.timesPerUser}
                  onChange={(value) => handleChange("timesPerUser", value)}
                  min={1}
                  max={10}
                  disabled={formData.firstTimeCustomerOnly}
                />
              </Form.Item>

              <Form.Item
                label={
                  <span className="font-medium text-black text-[13px]">
                    Total allowed redemptions
                  </span>
                }
              >
                <SliderWithValueBox
                  min={1}
                  max={10}
                  value={formData.timesRedeemable}
                  onChange={(val) => handleChange("timesRedeemable", val)}
                />
              </Form.Item>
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
              value={formData.terms}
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
            Update
          </Button>
        </div>
      </div>
    </Drawer>
  );
}
