import { Button } from "antd";
import discount from "@/../public/assests/discount-shape.svg";
import lineGraph from "../../../../../../public/assests/Line Chart-2.png";
import pieChart from "@/../public/assests/pieChart2.png";

import Image from "next/image";

const showOverlay = true;

export default function OrderAnalyticsWithEarnings() {
  return (
    <div className="relative grid grid-cols-12 gap-10 p-6  bg-white rounded-xl border">
      {showOverlay && (
        <div className="absolute inset-0 z-10 flex items-center justify-center backdrop-blur-sm bg-white/80 rounded-xl">
          <div className="flex flex-col items-center justify-center gap-4 px-6">
            <Image
              src={discount}
              alt="Onboarding Complete"
              className="w-18 h-18"
            />
            <p className="font-bold text-black text-lg">
              Upgrade to Growth plan to access more analytics
            </p>
            <p className="text-[#797979] text-sm font-medium mb-4 w-[60%] text-center tracking-wide">
              You're currently on the Free Growth Plan. Upgrade to the Growth
              Plan to unlock detailed analytics and additional features.
            </p>
            <Button type="primary">Upgrade now</Button>
          </div>
        </div>
      )}

      {/* Line Graph (Order Analytics) */}
      <div className="col-span-9  relative h-72 px-4">
        <Image
          src={lineGraph}
          alt="Line Graph"
          className="w-full h-full  object-fill"
        />
      </div>

      {/* Pie Chart (Earnings) */}
      <div className="col-span-3 relative  border-none px-4">
        <Image
          src={pieChart}
          alt="Earnings Pie"
          className="w-full h-72 object-fill "
        />
      </div>
    </div>
  );
}
