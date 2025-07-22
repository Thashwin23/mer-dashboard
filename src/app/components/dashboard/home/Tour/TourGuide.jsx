"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { EllipsisOutlined } from "@ant-design/icons";
import { Button, Space, Tour } from "antd";

const TourGuide = ({ data }) => {
  const router = useRouter();

  const ref1 = useRef(null);
  const ref2 = useRef(null);
  const ref3 = useRef(null);

  const [open, setOpen] = useState(false);
  const tourCompletedRef = useRef(false); // ✅ in-memory persistence

  useEffect(() => {
    if (data.length === 0 && !tourCompletedRef.current) {
      setOpen(true);
    }
  }, [data]);

  const steps = [
    {
      title: "Upload File",
      description: "Put your files here.",
      cover: (
        <img
          alt="tour.png"
          src="https://user-images.githubusercontent.com/5378891/197385811-55df8480-7ff4-44bd-9d43-a7dade598d70.png"
        />
      ),
      target: () => ref1.current,
    },
    {
      title: "Save",
      description: "Save your changes.",
      target: () => ref2.current,
    },
    {
      title: "Other Actions",
      description: "Click to see other actions.",
      target: () => ref3.current,
    },
  ];

  const handleFinish = () => {
    tourCompletedRef.current = true; // ✅ persist completion
    setOpen(false);
    router.push("/dashboard/offers?setOpen=true");
  };

  return (
    <>
      <Space>
        <Button ref={ref1}>Upload</Button>
        <Button ref={ref2} type="primary">
          Save
        </Button>
        <Button ref={ref3} icon={<EllipsisOutlined />} />
      </Space>

      <Tour
        open={open}
        onClose={() => setOpen(false)}
        steps={steps}
        type="primary"
        mask={false}
        onFinish={handleFinish}
      />
    </>
  );
};

export default TourGuide;
