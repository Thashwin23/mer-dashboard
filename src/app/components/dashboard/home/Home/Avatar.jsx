import { User } from "iconsax-react";

function Avatar({ src }) {
  const hasImage = Boolean(src);

  return hasImage ? (
    <img
      src={src}
      alt="profile"
      width={64}
      height={64}
      className="h-[4rem] w-[4rem] rounded-[8px] object-cover"
      onError={(e) => {
        e.target.onerror = null; // Prevents infinite loop
        e.target.src = ""; // Clear to trigger fallback
      }}
    />
  ) : (
    <div className="h-[4rem] w-[4rem] rounded-[8px] bg-gray-300 flex items-center justify-center">
      <User size="24" color="#666" />
    </div>
  );
}

export default Avatar;
