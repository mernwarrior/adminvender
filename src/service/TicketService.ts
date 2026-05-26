import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import axiosInstance from "src/configs/axios.config";
import { SupportTicketResponse } from "src/types/SupportTicketType";
import { SupportMessageResponse } from "src/types/TicketType";

// ✅ GET TICKETS
const getSupportTickets = async (
  page: number,
  limit: number,
  keyword: string
): Promise<SupportTicketResponse> => {
  const res = await axiosInstance.get(
    `/support?page=${page}&limit=${limit}&keyword=${keyword}`
  );
  return res.data;
};

export const useGetSupportTickets = (
  page: number,
  limit: number,
  keyword: string
) => {
  return useQuery({
    queryKey: ["support-tickets", page, limit, keyword],
    queryFn: () => getSupportTickets(page, limit, keyword),
  });
};

// ✅ CREATE TICKET
const createSupport = async (data: FormData) => {
  const res = await axiosInstance.post("/support", data);
  return res.data;
};

export const useCreateSupport = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createSupport,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["support-tickets"] });
    },
  });
};

// ✅ GET MESSAGES
const getMessages = async (
  ticketId: string
): Promise<SupportMessageResponse> => {
  const res = await axiosInstance.get(`/support/${ticketId}/messages`);
  return res.data;
};

export const useGetMessages = (ticketId: string) => {
  return useQuery({
    queryKey: ["support-messages", ticketId],
    queryFn: () => getMessages(ticketId),
    enabled: !!ticketId,
  });
};

// ✅ SEND MESSAGE (REPLY)
const sendMessage = async ({
  ticketId,
  message,
}: {
  ticketId: string;
  message: string;
}) => {
  const res = await axiosInstance.post(
    `/support/${ticketId}/messages`,
    { message }
  );
  return res.data;
};

export const useSendMessage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: sendMessage,
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["support-messages", variables.ticketId],
      });
    },
  });
};