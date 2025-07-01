"use client";

const CustomerHeader = ({ totalCustomers = 0, totalOffers = 0 }) => {
  return (
    <div className="flex sticky justify-between items-center px-12 bg-[#e4e4e4] h-[3.8rem] p-4 w-full">
      {/* Left Section: Metrics */}
      <div className="flex gap-8">
        <div>
          <h3 className="text-[16px] font-semibold text-black mb-0">
            {totalCustomers}
          </h3>
          <p className="text-sm text-gray-500 mt-[-2px]">Customers</p>
        </div>
        {/* <div>
          <h3 className="text-[16px] font-semibold text-black mb-0">
            {totalOffers}
          </h3>
          <p className="text-sm text-gray-500 mt-[-2px]">Offers applied</p>
        </div> */}
      </div>

      {/* Right Section: Status Tag */}
      {/* <div className="bg-[#36bc69] text-white px-4 py-2 rounded-lg text-sm font-medium">
        Counter open
      </div> */}
    </div>
  );
};

export default CustomerHeader;
