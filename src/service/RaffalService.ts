import { useQuery, useMutation, useQueryClient, UseMutationOptions } from '@tanstack/react-query'
import axiosInstance from 'src/configs/axios.config'
import { AxiosError } from 'axios'
import { RaffalListResponse, Raffal, CategoryApiResponse } from 'src/types/RaffalType'
import { Category } from 'src/types/categoryType'

/* =========================================================
   TYPES
========================================================= */

type FetchRaffalParams = {
  keyword?: string
  page?: number
  limit?: number
  status?: string
}

type DeleteRaffalPayload = {
  _id: string
}


/* =========================================================
   FETCH RAFFALS
========================================================= */

const fetchRaffals = async (params: FetchRaffalParams): Promise<RaffalListResponse> => {
  const response = await axiosInstance.get('/raffal', {
    params: {
      keyword: params.keyword,
      page: params.page,
      limit: params.limit,
      status: params.status
    }
  })

  return response.data
}

export const useFetchRaffals = (params: FetchRaffalParams) =>
  useQuery({
    queryKey: ['raffals', params],
    queryFn: () => fetchRaffals(params)
  })

export const fetchCategoriesAPI = async (keyword?: string,page = 1,limit = 10): Promise<CategoryApiResponse> => {
  const res = await axiosInstance.get("/category", {
    params: { page, limit, keyword },
  });
  return res.data;
};

export const fetchCategories = async (keyword?: string): Promise<Category[]> => {
  const response = await fetchCategoriesAPI(keyword);
  return response.data;
};

const fetchRaffalbyID = async (id: string): Promise<{ data: Raffal }> => {
  const response = await axiosInstance.get(`/raffal/${id}`)
  return response.data
}

export const useFetchRaffalbyId = (id: string, options?: { enabled?: boolean }) =>
  useQuery({
    queryKey: ['raffal-details', id],
    queryFn: () => fetchRaffalbyID(id),
    enabled: !!id && (options?.enabled ?? true)
  })



const createRaffal = async (payload: FormData): Promise<any> => {
  const response = await axiosInstance.post('/raffal/create', payload, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })

  return response.data
}

export const useCreateRaffal = (options?: UseMutationOptions<any, AxiosError, FormData>) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createRaffal,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['raffals'] }),
    ...options
  })
}


type UpdateRaffalPayload = {
  id: string
  data: FormData
}

const updateRaffal = async ({ id, data }: UpdateRaffalPayload): Promise<any> => {
  const response = await axiosInstance.patch(`/raffal/status/${id}`, data, {
    headers: {
      'Content-Type': 'application/json' // ✅ FIXED
    }
  })

  return response.data
}

export const useUpdateRaffal = (
  options?: UseMutationOptions<any, AxiosError, UpdateRaffalPayload>
) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: updateRaffal,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['raffals'] }),
    ...options
  })
}


const deleteRaffal = async ({ _id }: DeleteRaffalPayload): Promise<any> => {
  const response = await axiosInstance.delete(`/raffal/${_id}`)
  return response.data
}

export const useDeleteRaffal = (
  options?: UseMutationOptions<any, AxiosError, DeleteRaffalPayload>
) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteRaffal,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['raffals'] }),
    ...options
  })
}