import { Slider } from "antd";

const SliderWithValueBox = ({ value, onChange, min, max }) => {
  return (
    <div className="w-full flex gap-2">
      <Slider
        min={min}
        max={max}
        value={value}
        onChange={onChange}
        tooltip={{ open: false }}
        className="w-full"
      />

      <div className=" text-[#858585] bg-white border rounded-lg w-[2.7rem] h-[2.2rem] p-2 px-4 font-medium  text-sm shadow ">
        {value}
      </div>
    </div>
  );
};

export default SliderWithValueBox;
