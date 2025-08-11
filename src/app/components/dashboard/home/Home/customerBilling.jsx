"use client";
import React, { useEffect, useState } from "react";
import {
  Button,
  Typography,
  Card,
  Tooltip,
  message,
  Popconfirm,
  QRCode,
  Input,
} from "antd";
import {
  Copy,
  DiscountShape,
  ProfileDelete,
  TickCircle,
} from "iconsax-reactjs";
import clientApi from "@/app/helpers/ClientApi";
import { handleApiError } from "@/app/helpers/ErrorHandling";
import clearCachesByServerAction from "@/app/helpers/RefreshPage";
import { User } from "iconsax-react";

const { Text } = Typography;

const CustomerInteractionPanel = ({ data }) => {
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
  const [userHasSelected, setUserHasSelected] = useState(false);

  const fetchCustomer = async () => {
    setLoading(true);
    try {
      const res = await clientApi.get("/offers/pending");
      const data = res.data?.pendingOffers;

      if (data?.length) {
        setCustomer(data);
        setOfferId(data[0]?._id);

        setStep(1);
      }
      setLoading(false);
    } catch (error) {
      handleApiError(error, "Failed to fetch customer.");
      setLoading(false);
    }
  };

  useEffect(() => {
    if (step !== 0) return;

    const interval = setInterval(() => {
      fetchCustomer();
    }, 5000);

    return () => clearInterval(interval);
  }, [step]);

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
      console.log(error, "error");
      handleApiError(error);
    } finally {
      setLoading(false);
    }
  };
  const handleApplyOffer = (offer, amtVal = amount) => {
    setUserHasSelected(true);

    if (!offer) {
      setCouponId(null);
      setSelectedOffer(null);
      setDiscount(0);
      setToPay(parseFloat(amtVal || 0).toFixed(2));
      return;
    }

    setCouponId(offer._id);
    setSelectedOffer(offer);

    const amt = parseFloat(amtVal);
    if (!amt || isNaN(amt) || amt <= 0) {
      setDiscount(0);
      setToPay("");
      return;
    }

    const discountValue = offer.isPercent
      ? Math.min((amt * offer.discAmount) / 100, offer.maxOffer || Infinity)
      : Math.min(offer.discAmount, amt);
    const finalPay = Math.max(amt - discountValue, 0);

    setDiscount(discountValue.toFixed(2));
    setToPay(finalPay.toFixed(2));
  };

  useEffect(() => {
    if (selectedOffer !== null) {
      handleApplyOffer(selectedOffer, amount);
    }
  }, [selectedOffer, amount]);

  const handleConfirm = async () => {
    try {
      const response = await clientApi.post(`/offers/accept`, {
        status: CouponId ? "granted" : "noOffer",
        amount,
        offerId: CouponId,
        id: offerId ? offerId : "",
      });

      message.success(
        response?.data?.message || "Offer accepted successfully!"
      );

      resetPanel();
      clearCachesByServerAction("/dashboard/offers");
    } catch (error) {
      console.log(error, "error");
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
    <>
      {!customer && (
        <>
          <div className="w-full flex flex-col gap-4 items-center justify-center pb-16 h-[90vh]  ">
            <QRCode
              type="svg"
              value={`https://www.vitepe.com/?counterId=${data?.counterSlug}`}
            />
            <div className="mb-4 flex justify-start m-2">
              <Button
                loading={loading}
                type="primary"
                size="middle"
                onClick={fetchCustomer}
                className="!p-2"
              >
                Fetch Customer
              </Button>
            </div>
            <div className="text-center flex fle text-gray-500">
              Awaiting customer scan...
            </div>
          </div>
        </>
      )}

      <div className="w-full">
        {customer && step === 1 && (
          <div>
            <div className="w-full bg-[#f2f2f2]">
              <div className="pt-6 p-2 mx-6 w-[19rem] h-[12rem]">
                {/* <p className="text-[14px] text-[#535353] font-medium">
                  Please confirm if this is your customer
                </p> */}
                <div className="flex items-center rounded-xl space-x-4 p-3 mt-2 bg-white relative">
                  {user?.profileImage ? (
                    <img
                      src={user.profileImage}
                      alt="profile"
                      width={64}
                      height={64}
                      className="h-[4rem] w-[4rem] rounded-[8px] object-cover"
                      onError={(e) => {
                        e.target.src = ""; // clear src so fallback renders
                      }}
                    />
                  ) : (
                    <div className="h-[4rem] w-[4rem] rounded-[8px] bg-gray-300 flex items-center justify-center">
                      <User size="24" color="#666" />
                    </div>
                  )}
                  <div>
                    <Text className="font-bold text-[16px] text-[#151515]">
                      {user?.fullName}
                    </Text>
                    <p className="text-[12px] text-[#151515] font-medium">
                      {user?.phone}
                    </p>
                  </div>

                  <Button
                    size="small"
                    onClick={handleCancel}
                    className=" bg-[#FEE3E3] border border-red-400 text-red-400"
                  >
                    Reject
                  </Button>
                  {/* <div
                    onClick={handleCancel}
                    className="w-[2rem] h-[2rem] cursor-pointer absolute bottom-1 right-2"
                  >
                    <ProfileDelete size={26} color="#535353" />
                  </div> */}
                </div>
              </div>
            </div>
            <div className="w-[18rem] m-6 mx-8 bg-white">
              <p className="text-[#121613] text-base font-medium mb-1">
                Bill Amount
              </p>

              <Input
                prefix="$"
                size="large"
                inputMode="numeric"
                pattern="[0-9]*"
                value={amount}
                onChange={handleChange}
                placeholder="0.00"
                className=" w-full text-[#858585] text-base font-medium outline-none bg-transparent"
              />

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
              <div className="pt-6 p-2 mx-6 w-[19rem] h-[10rem]">
                <div className="flex items-center rounded-xl space-x-4 p-3 mt-2 bg-white">
                  {user?.profileImage ? (
                    <img
                      src={user.profileImage}
                      alt="profile"
                      width={64}
                      height={64}
                      className="h-[4rem] w-[4rem] rounded-[8px] object-cover"
                      onError={(e) => {
                        e.target.src = ""; // clear src so fallback renders
                      }}
                    />
                  ) : (
                    <div className="h-[4rem] w-[4rem] rounded-[8px] bg-gray-300 flex items-center justify-center">
                      <User size="24" color="#666" />
                    </div>
                  )}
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

            <div className="w-[19rem] px-2 m-6 ">
              <div className="text-lg font-medium text-[#7a7a7a]  mb-2">
                Select offer
              </div>
              {/* Offer Cards */}
              {offerData?.map((offer) => {
                const isSelected = offer._id === CouponId;
                return (
                  <div
                    key={offer._id}
                    onClick={() => handleApplyOffer(offer, amount)}
                    className={`flex p-2 items-center cursor-pointer gap-2 rounded-lg border-2 mb-2 relative ${
                      isSelected
                        ? "border-green-500 bg-[#ebf9f1]"
                        : "border-[#ededed] bg-white"
                    }`}
                  >
                    <div className="flex gap-1 flex-col justify-start text-sm text-gray-600">
                      {isSelected && (
                        <span className="font-medium text-[#151515] text-[14px] absolute bottom-2 right-2">
                          <TickCircle size={24} color="#36BC69" />
                        </span>
                      )}
                      <span className={`text-[#36BC69] text-[16px] font-bold`}>
                        {offer.offerCode}
                      </span>
                    </div>
                  </div>
                );
              })}
              <div
                onClick={() => handleApplyOffer(null, amount)}
                className={`flex p-2 cursor-pointer gap-2 rounded-lg border-2 mb-2 ${
                  !CouponId
                    ? "border-green-500 bg-[#ebf9f1]"
                    : "border-[#ededed] bg-white"
                }`}
              >
                {/* Add No Offer Card */}
                <span
                  className={` w-full h-[2.5rem] pt-2 text-center text-[18px] font-bold ${
                    userHasSelected && !CouponId
                      ? "border-green-500 bg-[#ebf9f1] text-[#36bc69]"
                      : "border-[#ededed] bg-white"
                  }`}
                >
                  NO OFFER
                </span>
              </div>

              <div className="flex mt-6 justify-between items-center">
                <span className="text-[#7a7a7a] text-[16px] font-medium">
                  Discount
                </span>
                <div className="flex items-center justify-between px-[10px] py-1.5 border border-gray-200 rounded-lg bg-white shadow-sm min-w-[100px]">
                  <div className="flex items-center">
                    <span className="text-[#151515] font-medium text-xl">
                      $
                    </span>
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
                    <span className="text-[#151515] font-medium text-xl">
                      $
                    </span>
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

              <div className="flex justify-center mt-9 gap-4 w-full">
                <Popconfirm
                  title="Reject Redeem Request?"
                  description="Are you sure to reject redeem request?"
                  onConfirm={handleCancel}
                  okText="Yes"
                  cancelText="No"
                >
                  <Button className=" font-medium rounded-lg h-[2.4rem] w-full bg-![#E5E5E5] border border-red-400 text-red-400">
                    Reject
                  </Button>
                </Popconfirm>
                <Button
                  onClick={handleConfirm}
                  type={userHasSelected ? "primary" : "default"}
                  disabled={!userHasSelected}
                  style={{
                    backgroundColor: userHasSelected ? undefined : "#E5E5E5",
                    color: userHasSelected ? undefined : "#676767",
                    borderColor: userHasSelected ? undefined : "#E5E5E5",
                  }}
                  className="font-medium h-[2.4rem] w-full rounded-lg "
                >
                  Confirm
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default CustomerInteractionPanel;
