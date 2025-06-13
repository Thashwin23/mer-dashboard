import { Avatar, Card, Drawer, Table } from "antd";
import { Clock, DollarSquare, Gift, ShoppingBag } from "iconsax-react";

const CustomerDrawer = ({ visible, onClose }) => {
  const summary = [
    {
      title: "Last Visit",
      value: "2 days ago",
      icon: <Clock size="28" color="#151515" />,
    },
    {
      title: "Total Visits",
      value: "8",
      icon: <ShoppingBag size="28" color="#151515" />,
    },
    {
      title: "Total Spent",
      value: "$560.00",
      icon: <DollarSquare size="28" color="#151515" />,
    },
    {
      title: "Total Discount",
      value: "$125.00",
      icon: <Gift size="28" color="#151515" />,
    },
  ];

  const columns = [
    {
      title: "Date",
      dataIndex: "dateTime",
      key: "dateTime",
      render: (text) => new Date(text).toLocaleString(),
    },
    {
      title: "Total",
      dataIndex: "total",
      key: "total",
      render: (text) => `$${text}`,
    },
    {
      title: "Discount",
      dataIndex: "discount",
      key: "discount",
      render: (text) => `$${text}`,
    },
    {
      title: "Paid Amount",
      dataIndex: "paidAmount",
      key: "paidAmount",
      render: (text) => `$${text}`,
    },
    {
      title: "Offer",
      dataIndex: "offerApplied",
      key: "offerApplied",
    },
  ];

  const dataSource = [
    {
      key: "1",
      dateTime: "2025-06-11T10:26:24.028Z",
      total: "200.00",
      discount: "45.00",
      paidAmount: "155.00",
      offerApplied: "OFFER45",
    },
  ];

  return (
    <Drawer
      title="Customer Details"
      placement="right"
      className="!bg-[#F9F9F9]"
      onClose={onClose}
      visible={visible}
      width={650}
    >
      <div className="w-full">
        <div className="flex items-center gap-4 mb-6 ">
          <Avatar size={64} src="https://via.placeholder.com/64" />
          <div>
            <div className="text-xl font-semibold flex items-center gap-2">
              Mark D
            </div>
            <div className="text-sm text-gray-500">mark.d@example.com</div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 ">
          {summary.map((item, idx) => (
            <Card className="!rounded-lg !shadow-sm">
              <div className="flex items-center justify-start gap-5">
                <div className="text-2xl text-primary">{item.icon}</div>
                <div>
                  <div className="text-sm text-gray-500">{item.title}</div>
                  <div className="text-lg font-bold text=[#151515]">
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
            dataSource={dataSource}
            columns={columns}
            pagination={false}
            bordered
          />
        </div>
      </div>
    </Drawer>
  );
};

export default CustomerDrawer;
