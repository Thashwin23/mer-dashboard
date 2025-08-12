"use client";
import lottie from "lottie-web";
import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import vitepeAnime from "../../../../public/assests/vitepeAnime.json";

export default function AnimatedLoading() {
  const router = useRouter();
  const container = useRef(null);

  useEffect(() => {
    const token = Cookies.get("token");

    if (token) {
      router.replace("/dashboard/home");
    } else {
      router.replace("/login");
    }
  }, [router]);

  useEffect(() => {
    lottie.loadAnimation({
      container: container.current,
      animationData: vitepeAnime,
      renderer: "svg",
      loop: true,
      autoplay: true,
    });
  }, []);

  //---------------To delay---------------------------
  const [hold, setHold] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setHold(false);
    }, 3000); // Minimum 3 seconds
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className=" w-full h-[100dvh] overflow-hidden flex justify-center items-center bg-[#e8e8e8]">
      <div
        ref={container}
        className=" w-full scale-[1.2] ml-[-20px] h-[300px]"
      ></div>
    </div>
  );
}
