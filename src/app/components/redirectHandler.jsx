"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";

const RedirectHandler = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = Cookies.get("token");

    if (token) {
      router.replace("/dashboard/home");
    } else {
      router.replace("/login");
    }

    // Set timeout just in case redirect takes time
    const timeout = setTimeout(() => {
      setLoading(false);
    }, 3000); // optional delay fallback

    return () => clearTimeout(timeout);
  }, [router]);

  return (
    <div className="h-screen flex items-center justify-center bg-white">
      <span className="text-gray-500 text-lg animate-pulse">
        Redirecting...
      </span>
    </div>
  );
};

export default RedirectHandler;
