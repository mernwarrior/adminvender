import { useQuery } from "@tanstack/react-query";
import axiosInstance from "src/configs/axios.config";
import { NotificationResponse } from "src/types/notification";
// import { NotificationResponse } from "src/types/notification.types";

// API CALL
const fetchNotifications = async (
  page: number,
  limit: number
): Promise<NotificationResponse> => {
  const res = await axiosInstance.get("/user/notifications", {
    params: { page, limit },
  });

  return res.data;
};

// HOOK
export const useNotifications = (page: number, limit: number) => {
  return useQuery({
    queryKey: ["notifications", page, limit],
    queryFn: () => fetchNotifications(page, limit),
    // keepPreviousData: true,
  });
};