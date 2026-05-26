// src/service/withdrawalService.ts

import { useQuery } from '@tanstack/react-query'
import axiosInstance from 'src/configs/axios.config'
import { ApproveWithdrawalPayload, WithdrawalListResponse } from 'src/types/withdrawalType'

export interface FetchWithdrawalParams {
  page?: number
  limit?: number
  keyword?: string
  status?: string       // 'all' | 'pending' | 'approved' | 'rejected'
  dateFilter?: string   // 'all' | 'today' | '1week' | '1month' | '2month' | '3month' | 'custom'
  startDate?: string    // ISO date string, only sent when dateFilter === 'custom'
  endDate?: string      // ISO date string, only sent when dateFilter === 'custom'
}

const fetchWithdrawals = async (params: FetchWithdrawalParams): Promise<WithdrawalListResponse> => {
  const isCustom = params.dateFilter === 'custom'

  const response = await axiosInstance.get('/withdrawal/list', {
    params: {
      page: params.page ?? '',
      limit: params.limit ?? '',
      keyword: params.keyword || '',
      // Send 'all' as empty string so the backend ignores it
      status: params.status === 'all' ? '' : (params.status ?? ''),
      date: !isCustom && params.dateFilter !== 'all' ? params.dateFilter : '',
      startDate: isCustom ? (params.startDate ?? '') : '',
      endDate: isCustom ? (params.endDate ?? '') : ''
    }
  })

  return response.data
}

export const useFetchWithdrawals = (params: FetchWithdrawalParams) =>
useQuery({
  queryKey: ['withdrawals', params],
  queryFn: () => fetchWithdrawals(params),
  refetchOnWindowFocus: true
})
  
  export const approveWithdrawal = async (id: string, payload: ApproveWithdrawalPayload) => {
  const response = await axiosInstance.patch(`/withdrawal/approve/${id}`, payload)

  return response.data
}