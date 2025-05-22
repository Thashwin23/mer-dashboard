"use client";
import React, { useEffect, useState } from "react";
import { Button, Typography, Card, Tooltip, message } from "antd";
import { Copy, DiscountShape, ProfileDelete } from "iconsax-reactjs";
import clientApi from "@/app/helpers/ClientApi";
import { handleApiError } from "@/app/helpers/ErrorHandling";

const { Text } = Typography;

const CustomerInteractionPanel = () => {
  const [customer, setCustomer] = useState(null);
  const [step, setStep] = useState(0); // 0 = idle, 1 = accepted, 2 = proceeded
  const [amount, setAmount] = useState("");
  const [discount, setDiscount] = useState("");
  const [toPay, setToPay] = useState("");
  const [offerCode, setOfferCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [offerId, setOfferId] = useState("");
  const [CouponId, setCouponId] = useState("");
  const [offerData, setOfferData] = useState([]);
  const [selectedOffer, setSelectedOffer] = useState(null);

  const fetchCustomer = async () => {
    try {
      const res = await clientApi.get("/offers/pending");
      const data = res.data?.pendingOffers;

      if (data?.length) {
        setCustomer(data);
        setOfferId(data[0]?._id);

        setStep(1);
      }
    } catch (error) {
      handleApiError(error, "Failed to fetch customer.");
    }
  };

  const handleChange = (e) => {
    const val = e.target.value;
    if (val === "" || (!isNaN(val) && Number(val) >= 0)) {
      setAmount(val);
    }
  };

  const handleProceed = async () => {
    if (!amount || isNaN(amount)) return;

    setLoading(true);
    try {
      const response = await clientApi.post(`/offers/addAmountToClaimOffer`, {
        id: offerId,
        amount: Number(amount),
      });

      const offers = response?.data?.offers || [];
      setOfferData(offers);

      setStep(2);
    } catch (error) {
      handleApiError(error);
    } finally {
      setLoading(false);
    }
  };

  const handleApplyOffer = (offer, amount) => {
    setCouponId(offer._id);
    setOfferCode(offer.offerCode);
    setSelectedOffer(offer); // <-- store selected offer in state

    const amt = parseFloat(amount);
    if (!amt || isNaN(amt) || amt <= 0) {
      setDiscount(0);
      setToPay("");
      return;
    }

    const discountValue = offer.isPercent
      ? Math.min((amt * offer.discAmount) / 100, offer.maxOffer || Infinity)
      : Math.min(offer.discAmount, amt);

    const finalPay = Math.max(amt - discountValue, 0);

    setDiscount(discountValue);
    setToPay(finalPay.toFixed(2));
  };

  useEffect(() => {
    if (selectedOffer && amount && !isNaN(parseFloat(amount))) {
      handleApplyOffer(selectedOffer, amount);
    }
  }, [amount, selectedOffer]);

  const handleConfirm = async () => {
    try {
      const response = await clientApi.post(`/offers/accept`, {
        status: "granted",
        amount,
        offerId: CouponId,
        id: offerId,
      });

      message.success(
        response?.data?.message || "Offer accepted successfully!"
      );
      resetPanel();
    } catch (error) {
      handleApiError(error);
    }
  };

  const handleCancel = async () => {
    try {
      const response = await clientApi.post("/offers/reject", {
        id: offerId,
        status: "rejected",
      });
      message.success(response?.data?.message);
    } catch (error) {
      handleApiError(error);
    } finally {
      resetPanel();
    }
  };

  const resetPanel = () => {
    setCustomer(null);
    setStep(0);
    setAmount("");
    setDiscount("");
    setToPay("");
    setOfferCode("");
    setOfferId("");
    setOfferData([]);
  };

  const copyToClipboard = (val) => {
    if (val !== "") navigator.clipboard.writeText(val);
  };

  const user = customer?.[0]?.user;

  return (
    <div className="w-full">
      <div className="mb-4">
        <Button type="primary" onClick={fetchCustomer}>
          Fetch Customer
        </Button>
      </div>

      {!customer && (
        <Card className="text-center text-gray-500">
          Awaiting customer scan...
        </Card>
      )}

      {customer && step === 1 && (
        <div>
          <div className="w-full bg-[#f2f2f2]">
            <div className="pt-6 p-2 mx-6 w-[20rem] h-[12rem]">
              <p className="text-[14px] text-[#535353] font-medium">
                Please confirm if this is your customer
              </p>
              <div className="flex items-center rounded-xl space-x-4 p-3 mt-2 bg-white relative">
                <img
                  src={`https://randomuser.me/api/portraits/men/32.jpg`}
                  alt="profile"
                  width={64}
                  height={64}
                  className="h-[4rem] w-[4rem] rounded-[8px] object-cover"
                />
                <div>
                  <Text className="font-bold text-[16px] text-[#151515]">
                    {user?.fullName}
                  </Text>
                  <p className="text-[12px] text-[#151515] font-medium">
                    {user?.phone}
                  </p>
                </div>
                <Tooltip title="Reject">
                  <div
                    onClick={handleCancel}
                    className="w-[2rem] h-[2rem] cursor-pointer absolute bottom-1 right-2"
                  >
                    <ProfileDelete size={26} color="#535353" />
                  </div>
                </Tooltip>
              </div>
            </div>
          </div>
          <div className="w-[19rem] m-6 mx-8 bg-white">
            <p className="text-[#121613] text-[12px] font-medium">
              Bill Amount
            </p>
            <div className="flex items-center h-12 px-4 rounded-lg border border-gray-200 bg-white shadow-sm">
              <span className="text-green-500 text-2xl font-semibold">$</span>
              <input
                inputMode="numeric"
                pattern="[0-9]*"
                value={amount}
                onChange={handleChange}
                placeholder="0.00"
                className="ml-1 w-24 text-[#858585] text-base font-medium outline-none bg-transparent"
              />
            </div>

            <Button
              className={`rounded-lg w-full text-[16px] font-bold mb-6 h-[2.5rem] mt-3 ${
                amount && parseFloat(amount) > 0
                  ? ""
                  : "bg-gray-300 border-none text-gray-500"
              }`}
              type={amount && parseFloat(amount) > 0 ? "primary" : "default"}
              onClick={handleProceed}
              disabled={!amount || parseFloat(amount) <= 0}
            >
              Proceed
            </Button>
          </div>
        </div>
      )}

      {customer && step === 2 && (
        <div className="space-y-4">
          <div className="w-full bg-[#f2f2f2]">
            <div className="pt-6 p-2 mx-6 w-[20rem] h-[10rem]">
              <div className="flex items-center rounded-xl space-x-4 p-3 mt-2 bg-white">
                <img
                  src={`https://randomuser.me/api/portraits/men/32.jpg`}
                  alt="profile"
                  width={64}
                  height={64}
                  className="h-[4rem] w-[4rem] rounded-[8px] object-cover"
                />
                <div>
                  <Text className="font-bold text-[16px] text-[#151515]">
                    {user?.fullName}
                  </Text>
                  <p className="text-[12px] text-[#151515] font-medium">
                    {user?.phone}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="w-[20rem] pl-3 m-4">
            {offerData?.map((offer) => {
              const isSelected = offer._id === CouponId;
              return (
                <div
                  key={offer._id}
                  onClick={() => handleApplyOffer(offer, amount)}
                  className={`flex p-2 cursor-pointer gap-2 rounded-lg border-2 mb-2 ${
                    isSelected
                      ? "border-green-500 bg-[#ebf9f1]"
                      : "border-[#ededed] bg-white"
                  }`}
                >
                  <DiscountShape
                    size={40}
                    className="opacity-[0.9] text-[#A6D7B9]"
                    variant="Bold"
                  />
                  <div className="flex gap-1 flex-col justify-start text-sm text-gray-600">
                    {isSelected && (
                      <span className="font-medium text-[#151515] text-[14px]">
                        Coupon applied
                      </span>
                    )}
                    <span
                      className={`text-[#36BC69] text-[16px] font-bold ${
                        isSelected ? "" : "mt-3"
                      }`}
                    >
                      {offer.offerCode}
                    </span>
                  </div>
                </div>
              );
            })}

            <div className="flex mt-6 justify-between items-center">
              <span className="text-[#7a7a7a] text-[16px] font-medium">
                Discount
              </span>
              <div className="flex items-center justify-between px-[10px] py-1.5 border border-gray-200 rounded-lg bg-white shadow-sm min-w-[100px]">
                <div className="flex items-center">
                  <span className="text-[#151515] font-medium text-xl">$</span>
                  <input
                    type="text"
                    value={discount}
                    readOnly
                    className="ml-1 w-[5rem] text-[#151515] font-medium text-xl outline-none bg-transparent"
                  />
                </div>
                <Copy
                  size={16}
                  className="text-[#979797] cursor-pointer hover:text-black"
                  onClick={() => copyToClipboard(discount)}
                />
              </div>
            </div>

            <div className="flex justify-between mt-5 items-center">
              <span className="text-[#7a7a7a] text-[16px] font-medium">
                To Pay
              </span>
              <div className="flex items-center justify-between px-[10px] py-1.5 border border-gray-200 rounded-lg bg-white shadow-sm min-w-[100px]">
                <div className="flex items-center">
                  <span className="text-[#151515] font-medium text-xl">$</span>
                  <input
                    type="text"
                    value={toPay}
                    readOnly
                    className="ml-1 w-[5rem] text-[#151515] font-medium text-xl outline-none bg-transparent"
                  />
                </div>
                <Copy
                  size={16}
                  className="text-[#979797] cursor-pointer hover:text-black"
                  onClick={() => copyToClipboard(toPay)}
                />
              </div>
            </div>

            <div className="flex justify-end mt-9 gap-5 px-3 w-[20rem]">
              <Button
                onClick={handleCancel}
                className="bg-[#e5e5e5] font-medium text-[#676767] rounded-lg h-[2.4rem] w-[7.3rem]"
              >
                Cancel
              </Button>
              <Button
                onClick={handleConfirm}
                type="primary"
                className="font-medium h-[2.4rem] w-[7.3rem] rounded-lg"
              >
                Confirm
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerInteractionPanel;
