"use client";
import { useRouter } from "next/navigation";

export default function PromoBanner({
  title,
  description,
  buttonText,
  buttonHref,
  onButtonClick,
  onCancel,
  svgSrc,
}) {
  const router = useRouter();

  const handleButtonClick = () => {
    if (onButtonClick) {
      onButtonClick(); // open drawer or custom action
    } else if (buttonHref) {
      router.push(buttonHref); // navigate to page
    }
  };

  const handleCancel = () => {
    if (onCancel) {
      onCancel(); // close drawer or cancel action
    }
  };

  return (
    <div className="mt-3 h-48 w-full bg-gradient-to-r from-[#0D5428] to-[#151515] rounded-xl flex items-center gap-3 justify-between px-6 relative overflow-hidden">
      {/* Left content */}
      <div className=" ml-1 text-white max-w-[26rem] flex flex-col justify-between items-start">
        <h2 className="text-lg font-semibold">{title}</h2>
        <p className="mt-1 text-sm text-gray-200">{description}</p>

        {buttonText && (
          <div className="flex gap-2 mt-4">
            <button
              onClick={handleButtonClick}
              className="px-4 py-2 bg-white text-black text-sm font-medium rounded-lg shadow hover:bg-gray-100"
            >
              {buttonText}
            </button>

            {onCancel && (
              <button
                onClick={handleCancel}
                className="px-4 py-2 bg-gray-500 text-white text-sm font-medium rounded-lg shadow hover:bg-gray-600"
              >
                Cancel
              </button>
            )}
          </div>
        )}
      </div>

      {/* Right SVG/Image */}
      {svgSrc && (
        <img
          src={svgSrc}
          alt="Banner Graphic"
          className="w-18 h-18 absolute border- right-[-6rem] bottom-[-9rem] object-fill p-4"
        />
      )}
    </div>
  );
}
