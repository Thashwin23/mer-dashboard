// helpers/errorHandler.js

import { message } from "antd";

export const handleApiError = (
  error,
  fallbackMessage = "Something went wrong"
) => {
  const errorMessage =
    error?.response?.data?.message || error?.message || fallbackMessage;

  message.error(errorMessage);
  console.error("API Error:", error);
};
