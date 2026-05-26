// src/service/TicketService.ts

import { useQuery } from '@tanstack/react-query'
import axiosInstance from 'src/configs/axios.config'
import { TicketListResponse } from 'src/types/getticket'
// import { TicketListResponse } from 'src/types/TicketType'



type FetchTicketParams = {
  keyword?: string
  page?: number
  limit?: number
  status?: string
  userId?: string   // ✅ ADD THIS
}

const fetchTickets = async (params: FetchTicketParams): Promise<TicketListResponse> => {
  const response = await axiosInstance.get('/ticket/all', {
    params: {
      page: params.page,
      limit: params.limit,
      status: params.status,
      userId: params.userId // ✅ send to API
    }
  })

  return response.data
}

export const useFetchTickets = (params: FetchTicketParams) =>
  useQuery({
    queryKey: ['tickets', params],
    queryFn: () => fetchTickets(params)
  })