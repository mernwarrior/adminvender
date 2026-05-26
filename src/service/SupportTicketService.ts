// src/service/TicketService.ts

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "src/configs/axios.config";

// ✅ GET Tickets
export const fetchSupportTickets = async (page: number, limit: number, keyword: string) => {
  const res = await axiosInstance.get("/support", {
    params: { page, limit, keyword },
  });
  return res.data;
};

export const useFetchSupportTickets = (page: number, limit: number, keyword: string) => {
  return useQuery({
    queryKey: ["support-tickets", page, limit, keyword],
    queryFn: () => fetchSupportTickets(page, limit, keyword),
  });
};

// ✅ GET Messages
export const fetchMessages = async (ticketId: string) => {
  const res = await axiosInstance.get(`/support/${ticketId}/messages`);
  return res.data;
};

export const useFetchMessages = (ticketId: string) => {
  return useQuery({
    queryKey: ["support-messages", ticketId],
    queryFn: () => fetchMessages(ticketId),
    enabled: !!ticketId,
  });
};

// ✅ Reply Message
export const replyMessage = async ({ ticketId, message }: any) => {
  const res = await axiosInstance.post(`/support/${ticketId}/message`, {
    message,
  });
  return res.data;
};

export const useReplyMessage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: replyMessage,
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["support-messages", variables.ticketId],
      });
    },
  });
};

export const closeTicket = async (ticketId: string) => {
  const res = await axiosInstance.patch(`/support/${ticketId}/close`);
  return res.data;
};

export const useCloseTicket = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: closeTicket,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["support-tickets"] });
    },
  });
};