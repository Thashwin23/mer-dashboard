"use client";
import ReviewsTable from "@/app/components/dashboard/home/reviews/ReviewTable";
import ReviewsCard from "@/app/components/dashboard/home/reviews/ReviewCards";
//import ReviewsCard from "@/app/components/dashboard/home/reviews/reviewCards";
import clientApi from "@/app/helpers/ClientApi";
import { Spin } from "antd";
import { useEffect, useState } from "react";

export const dynamic = "force-dynamic";

export default function CustomersLayout() {
  const [reviewsData, setReviewsData] = useState(null);
  const [loading, setLoading] = useState(false);
  const MAX_LIMIT = 3;

  useEffect(() => {
    const fetchReviewsData = async () => {
      setLoading(true);
      try {
        const response = await clientApi.get("/ratings/all");
        setReviewsData(response.data);
      } catch (error) {
        console.error("Failed to fetch customer data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchReviewsData();
  }, []);
  console.log(reviewsData, "reviewsData");

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[100vh] bg-white">
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div className="bg-[#f9f9f9] w-full min-h-[91.5vh] flex flex-col justify-start items-center p-4">
      {reviewsData?.length > 0 ? (
        <div>
          <ReviewsCard data={reviewsData} />
          <ReviewsTable data={reviewsData?.ratings} />
        </div>
      ) : (
        <div className="w-full text-center text-gray-500 mt-4">
          No reviews to display yet
        </div>
      )}
    </div>
  );
}
