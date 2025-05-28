"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import Loading from "react-loading";

const RedirectHandler = () => {
  const router = useRouter();
  const [loadingText, setLoadingText] = useState("Loading.");

  useEffect(() => {
    const token = Cookies.get("token");

    if (token) {
      router.replace("/dashboard/home");
    } else {
      router.replace("/login");
    }

    // Set timeout just in case redirect takes time
    let interval = setInterval(() => {
      setLoadingText((prev) => {
        switch (prev) {
          case "Loading":
            return "Loading.";
          case "Loading.":
            return "Loading..";
          case "Loading..":
            return "Loading...";
          default:
            return "Loading";
        }
      });
    }, 1000);
    return () => {
      clearInterval(interval);
    };
  }, [router]);

  const loadingSpinner = useMemo(
    () => (
      // <div className=" absolute bottom-0 w-full flex justify-center items-center mb-1">
      <Loading type="spin" color="gray" width={25} height={25} />
      // </div>
    ),
    []
  );

  return (
    <div className=" fixed w-screen h-[100dvh] inset-0 z-[100] bg-[#222] flex flex-col justify-center items-center">
      <div className="  w-[200px] h-[200px] relative ">
        <Image
          src={"/assests/loading.svg"}
          fill
          className="object-contain w-full "
        />
      </div>
      <div className=" text-gray-400 font-semibold w-[200px] text-center flex justify-center items-center ">
        <div className=" w-[5.3rem] border- text-left">{loadingText}</div>{" "}
        {loadingSpinner}
      </div>
    </div>
  );
};

export default RedirectHandler;
