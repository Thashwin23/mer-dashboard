import { Scatter } from "@ant-design/plots";

const DemoScatter = ({ data, loading }) => {
  if (loading) return <p>Loading scatter chart...</p>;

  // Transform [{ Sun: 0 }, ...] to [{ day: "Sun", value: 0 }, ...]
  const formattedData = data.map((entry) => {
    const [day, value] = Object.entries(entry)[0];
    return { day, value };
  });

  const dayOrder = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const config = {
    data: formattedData,
    xField: "day",
    yField: "value",
    pointStyle: { fillOpacity: 0.8 },
    xAxis: {
      title: { text: "Day of Week" },
      tickMethod: () => dayOrder,
    },
    yAxis: {
      title: { text: "Claims" },
    },
  };

  return <Scatter {...config} />;
};

export default DemoScatter;
