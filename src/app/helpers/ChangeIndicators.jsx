import { TrendUp, TrendDown } from "iconsax-react";
import { Typography } from "antd";

const { Text } = Typography;

const ChangeIndicator = ({ change }) => {
  console.log(change, "cheee");
  const isPositive = Number(change) >= 0;
  const color = isPositive ? "text-green-600" : "text-red-500";
  const Icon = isPositive ? TrendUp : TrendDown;
  const iconColor = isPositive ? "#16a34a" : "#dc2626";

  return (
    <div className="flex items-end pb-2 space-x-1">
      <Text className={`${color} font-medium text-[1rem]`}>{change}</Text>
      <Icon variant="Bold" size={16} color={iconColor} className="mb-1" />
    </div>
  );
};

export default ChangeIndicator;
