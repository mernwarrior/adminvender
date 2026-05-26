// src/service/AuditService.ts

import { useQuery } from '@tanstack/react-query'
import axiosInstance from 'src/configs/axios.config'
import { AuditListResponse } from 'src/types/AuditType'

type FetchAuditParams = {
  keyword?: string
  page?: number
  limit?: number
  action?: string
}

const fetchAudits = async (params: FetchAuditParams): Promise<AuditListResponse> => {
  const response = await axiosInstance.get('/auth/admin/audits', {
    params: {
      page: params.page,
      limit: params.limit,
      keyword: params.keyword,
      action: params.action
    }
  })

  return response.data
}

export const useFetchAudits = (params: FetchAuditParams) =>
  useQuery({
    queryKey: ['audits', params],
    queryFn: () => fetchAudits(params)
  })