const getMetricKey = (label) => {
  switch (label) {
    case "Total Orders":
      return "totalOrderValue";
    case "Avg Order Value":
      return "avgOrderValue";
    case "Offers redeemed":
      return "redeemedOffers";
    default:
      return "totalOrderValue";
  }
};

export default getMetricKey;
