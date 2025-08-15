"use client";
import { motion } from "framer-motion";

export default function SignupLayout({ children }) {
  return (
    <div className="grid grid-cols-12 min-h-screen">
      {/* Left Column - Common Image */}
      <div className="hidden lg:block col-span-5 bg-white">
        <motion.div
          className="hidden overflow-hidden lg:block lg:col-span-6 bg-white"
        >
          <motion.img
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: .6, delay: .2 }}
            src="/assests/signup.png"
            alt="Signup Frame"
            className="h-[100vh] object-fill w-full"
          />
        </motion.div>
      </div>

      {/* Right Column - Dynamic Page Content */}
      <div className="col-span-7 flex items-center justify-center  bg-[#F9F9F9] w-full">
        {children}
      </div>
    </div>
  );
}
