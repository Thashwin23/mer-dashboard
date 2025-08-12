"use client";

import card from "@/../public/assests/Card.png";
import discount from "@/../public/assests/discount-shape.svg";
import gift from "@/../public/assests/gift.svg";
import { Button, ConfigProvider, message, Modal } from "antd";
import { ArrowRight2 } from "iconsax-react";
import moment from "moment";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import WelcomeModal from "./WelcomeModal";
import clientApi from "@/app/helpers/ClientApi";

const TourGuide = ({ data, count, merchantData }) => {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  

  useEffect(() => {
    console.log(data, "dsdsdsd")
    if (data?.onboarding2Complete == false) {
      setOpen(true);
    }
  }, [data]);

  // useEffect(() => {
  //   if (count == 0) {
  //     setOpen(true);
  //   }
  // }, [data]);

  // useEffect(() => {
  //   const fetchData = async () => {
  //     setLoading(true);
  //     try {
  //       const Response = await clientApi.get(`/`);
  //       setgrowthPlanData(Response.data);
  //     } catch (error) {
  //       handleApiError(error);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   fetchData();
  // }, []);

  const handleNext = async () => {
    console.log(step)
    if (step == 0) {
      const response = await clientApi.post(`/dashboard/onboarding2`, {
        status: true
      });
      message.success(
        response?.data?.message || "Onboarding completed"
      );
    }
    if (step === 2) {
      setOpen(false);
      router.push("/dashboard/offers?setOpen=true");
    } else {
      setStep((prev) => prev + 1);
    }
  };

  const handleCancel = () => {
    setOpen(false);
    setStep(0);
  };

  const PlanExpiry = ({ endDate }) => {
    const now = moment();
    const end = moment(endDate, "DD-MM-YYYY"); // Explicit parsing

    const diffInDays = end.diff(now, "days");
    const diffInWeeks = end.diff(now, "weeks");
    const diffInMonths = end.diff(now, "months");

    let timeLeft = "";

    if (diffInMonths >= 1) {
      timeLeft = `${diffInMonths} ${diffInMonths === 1 ? "month" : "months"}`;
    } else if (diffInWeeks >= 1) {
      timeLeft = `${diffInWeeks} ${diffInWeeks === 1 ? "week" : "weeks"}`;
    } else if (diffInDays >= 1) {
      timeLeft = `${diffInDays} ${diffInDays === 1 ? "day" : "days"}`;
    } else {
      timeLeft = `already ended`;
    }

    return <p>This plan ends in {timeLeft}.</p>;
  };

  return (
    <Modal
      classNames={{ content: "!p-0 !overflow-hidden" }}
      open={open}
      footer={null}
      centered
      onCancel={handleCancel}
      width={720}
      closable={false}
    >
      {/* Modal 1 */}
      {step === 0 && (
        // <div className="flex flex-col items-center ">
        //   <div className="flex flex-col items-center h-[14rem] justify-center px-4 py-3 pt-4 w-full bg-[#E6F7ED]">
        //     <Image
        //       src={gift}
        //       alt="Onboarding Complete"
        //       className="w-26 h-26 mb-2"
        //     />
        //     <h2 className="text-xl font-bold text-[#36BC69] mb-1 ">
        //       Welcome to Vitepe
        //     </h2>
        //     <p className="text-[#3a3a3a] font-normal text-sm mb-4  ">
        //       Your onboarding is complete and your store is now live.
        //     </p>
        //   </div>

        //   <div className="w-full flex px-6 py-1 h-[8rem] justify-start items-start gap-2 mt-4">
        //     <Image
        //       src={discount}
        //       alt="Onboarding Complete"
        //       className="w-18 h-18 "
        //     />
        //     <div className="flex flex-col gap-1">
        //       <h3 className="text-[#F5BC00] font-semibold text-lg">
        //         You're on {data?.isFreeTrial ? "free " : "the "}
        //         {data?.planName}
        //       </h3>
        //       <div className="text-[#535353] font-normal text-sm">
        //         <PlanExpiry endDate={data?.planEndsOn} />
        //         Discover our plans to find tools for faster growth and more
        //         customers.
        //       </div>
        //     </div>
        //   </div>

        //   <div className="flex justify-end w-full gap-3 mx-6 my-4">
        //     {/* <ConfigProvider
        //       theme={{
        //         components: {
        //           Button: {
        //             colorPrimary: "#36BC69", // text color
        //             colorBgContainer: "#E7F7ED", // background for default/ghost type
        //             colorBorder: "#E7F7ED", // border color (if needed)
        //             ghostBg: "#E7F7ED", // for ghost or default types
        //           },
        //         },
        //       }}
        //     >
        //       <Button
        //         type="default"
        //         size="large"
        //         style={{
        //           backgroundColor: "#E7F7ED",
        //           color: "#36BC69",
        //           border: "none",
        //         }}
        //       >
        //         View Plans
        //       </Button>
        //     </ConfigProvider> */}
        //     <div className="flex items-center justify-between mr-6">
        //       <Button size="large" type="primary" onClick={handleNext}>
        //         Next <ArrowRight2 size={16} />
        //       </Button>
        //     </div>
        //   </div>
        // </div>
        <WelcomeModal
          handleNext={handleNext}
          data={data}
          merchantData={merchantData}
        />
      )}

      {/* Modal 2 */}
      {step === 1 && (
        <div className="w-full text-left p-4 px-6">
          <h2 className="text-lg font-bold mb-1">How vitepe works</h2>
          <p className="text-[#535353] font-normal text-sm mb-4">
            See how users claim offers and how you can manage offers
            effortlessly.
          </p>
          <video
            autoPlay
            loop
            controls
            className="w-full h-[19rem] object-fill rounded-lg border border-[#E0E0E0] bg-[#F5F5F5] mb-6"
          >
            <source src="/assests/video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          <div className="flex w-full items-center justify-end">
            <Button type="primary" onClick={handleNext} size="large">
              Next <ArrowRight2 size={16} className="ml-2" />
            </Button>
          </div>
        </div>
      )}

      {/* Modal 3 */}
      {step === 2 && (
        <div className="w-full rounded-lg">
          <Image
            src={card}
            alt="Offer Setup"
            className="w-full h-[18rem] object-fill mb-4"
          />
          <div className=" px-12 mb-6 h-52  flex flex-col justify-between">
            <div>
              {" "}
              <h2 className="text-base font-bold mb-6">
                Start by Creating Your First Offer
              </h2>
              <div className="text-gray-600 text-sm flex flex-col gap-3">
                <p>
                  Now that your profile is live, create your first offer and
                  start reaching users in your area.
                </p>
                <p>
                  Offers draw attention to your Vitepe store. They help you
                  stand out and attract new customers.
                </p>
              </div>
            </div>

            <div className="flex justify-end gap-2 mb-4">
              <ConfigProvider
                theme={{
                  components: {
                    Button: {
                      colorPrimary: "#36BC69", // text color
                      colorBgContainer: "#E7F7ED", // background for default/ghost type

                      ghostBg: "#E7F7ED", // for ghost or default types
                    },
                  },
                }}
              >
                <Button
                  size="large"
                  onClick={() => setOpen(false)}
                  style={{
                    backgroundColor: "#E7F7ED",
                    color: "#36BC69",
                    border: "none",
                  }}
                >
                  Maybe Later
                </Button>
              </ConfigProvider>

              <div className="flex items-center justify-between">
                <Button type="primary" onClick={handleNext} size="large">
                  Create your first offer <ArrowRight2 size={16} />
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
};

export default TourGuide;
