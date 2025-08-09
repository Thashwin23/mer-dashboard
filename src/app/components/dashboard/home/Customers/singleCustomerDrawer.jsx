import { useEffect, useState } from "react";
import { Avatar, Card, Drawer, Table, Spin, message, Tag } from "antd";
import { Clock, DollarSquare, Gift, ShoppingBag } from "iconsax-react";
import clientApi from "@/app/helpers/ClientApi"; // Adjust path if needed
import moment from "moment";
import { handleApiError } from "@/app/helpers/ErrorHandling";

const CustomerDrawer = ({ visible, onClose, userId }) => {
  const [customerData, setCustomerData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (userId && visible) {
      fetchCustomerData(userId);
    }
  }, [userId, visible]);

  const fetchCustomerData = async (id) => {
    setLoading(true);
    try {
      const res = await clientApi.get(`dashboard/customers/${id}`);
      setCustomerData(res.data?.[0] || null);
    } catch (err) {
      handleApiError(err);
    } finally {
      setLoading(false);
    }
  };

  const orders = customerData?.orders || [];
  console.log(customerData, "customerData");

  const summary = [
    {
      title: "Last Visit",
      value: customerData?.lastTransaction?.date
        ? moment(customerData.lastTransaction.date).fromNow()
        : "N/A",
      icon: <Clock size="28" color="#151515" />,
    },
    {
      title: "Member Since",
      value: customerData?.memberSince
        ? moment(customerData?.memberSince).format("MMM DD, YYYY")
        : "N/A",
      icon: <ShoppingBag size="28" color="#151515" />,
    },
    {
      title: "Total Spent",
      value: `$${customerData?.totalSpent}`,
      icon: <DollarSquare size="28" color="#151515" />,
    },
    {
      title: "Total Discount",
      value: `$${customerData?.totalDiscount}`,
      icon: <Gift size="28" color="#151515" />,
    },
  ];

  const columns = [
    {
      title: "Date",
      dataIndex: "date",
      key: "date",
      render: (text) => <div>{moment(text).format("MMM D, YYYY ")}</div>,
    },
    {
      title: "Total",
      dataIndex: "totalAmount",
      key: "totalAmount",
      render: (val) => `$${val}`,
    },
    {
      title: "Discount",
      dataIndex: "saving",
      key: "saving",
      render: (val) => `$${val}`,
    },
    {
      title: "Paid Amount",
      dataIndex: "amountClaimed",
      key: "amountClaimed",
      render: (val) => `$${val}`,
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => {
        let color = "default";
        let label = status;

        switch (status) {
          case "granted":
            color = "green";
            label = "Granted";
            break;
          case "rejected":
            color = "red";
            label = "Rejected";
            break;
          case "pending":
            color = "orange";
            label = "Pending";
            break;
          case "noOffer":
            color = "default";
            label = "No Offer";
            break;
        }

        return <Tag color={color}>{label}</Tag>;
      },
    },
  ];

  return (
    <Drawer
      title="Customer Details"
      placement="right"
      className="!bg-[#F9F9F9]"
      onClose={onClose}
      open={visible}
      width={650}
    >
      {loading ? (
        <div className="flex justify-center items-center h-full">
          <Spin />
        </div>
      ) : customerData ? (
        <div className="w-full">
          <div className="flex items-center gap-4 mb-6">
            <Avatar size={64} src="https://via.placeholder.com/64" />
            <div>
              <div className="text-xl font-semibold flex items-center gap-2">
                {customerData.name || "N/A"}
              </div>
              <div className="text-sm text-gray-500">
                {customerData?.email?.trim()
                  ? `${customerData?.email} / ${customerData?.phone}`
                  : customerData?.phone}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {summary.map((item, idx) => (
              <Card key={idx} className="!rounded-lg !shadow-sm">
                <div className="flex items-center justify-start gap-5">
                  <div className="text-2xl text-primary">{item.icon}</div>
                  <div>
                    <div className="text-sm text-gray-500">{item.title}</div>
                    <div className="text-lg font-bold text-[#151515]">
                      {item.value}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-8">
            <h3 className="text-lg font-semibold mb-4">Recent Transactions</h3>
            <Table
              dataSource={orders.map((order) => ({
                key: order._id,
                ...order,
              }))}
              columns={columns}
              pagination={false}
              bordered
            />
          </div>
        </div>
      ) : (
        <div className="text-center text-gray-500 mt-10">
          No data available.
        </div>
      )}
    </Drawer>
  );
};

export default CustomerDrawer;
