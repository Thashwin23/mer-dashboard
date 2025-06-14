import { Scatter } from "@ant-design/plots";

const DemoScatter = ({ data, loading }) => {
  // Mapping numeric days to short names, starting from Monday
  const dayMapping = {
    1: "Mon",
    2: "Tue",
    3: "Wed",
    4: "Thu",
    5: "Fri",
    6: "Sat",
    0: "Sun",
  };

  const dayOrder = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  // Convert day numbers to day names
  const formattedData = data.map((item) => ({
    ...item,
    day: dayMapping[item.day], // Replace number with short name
  }));

  const config = {
    data: formattedData,
    xField: "day",
    yField: "timeOfDay",
    colorField: "status",
    pointStyle: { fillOpacity: 0.7 },

    xAxis: {
      title: { text: "Day" },
      // Ensure ticks for all days in order, even if no data
      tickMethod: () => dayOrder,
    },
  };

  if (loading) return <p>Loading scatter chart...</p>;

  return <Scatter {...config} />;
};

export default DemoScatter;
