"use client";
import React, { useState } from "react";
import { ConfigProvider, Segmented } from "antd";

// your actual imports
import Customerpage from "@/app/components/Analytics2/customers/customerpage";
import Offerspage from "@/app/components/Analytics2/offers/offerspage";
import Revenuepage from "@/app/components/Analytics2/revenue/revenuepage";

const DashboardSegmented = () => {
  const [selected, setSelected] = useState("Customers");

  return (
    <div className="h-full p-4 ">
      {/* Segmented control */}
      <div className="flex justify-start px-12 mb-4 bg-[#f9f9f9] ">
        <ConfigProvider
          theme={{
            components: {
              Segmented: {
                itemSelectedColor: "#000",
              },
            },
          }}
        >
          <div className="w-full flex justify-center p-2 ">
            <Segmented
              options={["Customers", "Offers", "Revenue"]}
              value={selected}
              onChange={(val) => setSelected(val)}
              
              shape="round"
              className="bg-gray-200 p-[4.5px] rounded-lg h-9 flex items-center"
              classNames={{
                item: "rounded text-gray-500 transition-colors duration-300 h-full flex items-center",
                itemSelected: "!bg-white !text-black shadow-sm",
                label: "px-4 text-xs",
              }}
            />
          </div>
        </ConfigProvider>
      </div>

      {/* Render page based on selection */}
      <div className="px-12 w-full flex flex-col items-center">
        {selected === "Customers" && <Customerpage />}
        {selected === "Offers" && <Offerspage />}
        {selected === "Revenue" && <Revenuepage />}
      </div>
    </div>
  );
};

export default DashboardSegmented;
