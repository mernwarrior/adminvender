import {
  useQuery,
  useMutation,
  useQueryClient,
  UseMutationOptions
} from '@tanstack/react-query'

import axiosInstance from 'src/configs/axios.config'

import { AxiosError } from 'axios'


import {
  Order,
  OrderListResponse,
  FetchOrderParams,
  DeleteOrderPayload
} from 'src/types/ordersTypes'
// =========================
// FETCH ORDERS
// =========================

const fetchOrders = async (
  params: FetchOrderParams
): Promise<OrderListResponse> => {
  const response = await axiosInstance.get('/orders', {
    params: {
      search: params.search,
      page: params.page,
      limit: params.limit
    }
  })

  return response.data
}

export const useFetchOrders = (
  params: FetchOrderParams
) =>
  useQuery({
    queryKey: ['orders', params],
    queryFn: () => fetchOrders(params)
  })

// =========================
// FETCH ORDER BY ID
// =========================

const fetchOrderById = async (
  id: string
): Promise<{ data: Order }> => {
  const response = await axiosInstance.get(
    `/orders/${id}`
  )

  return response.data
}

export const useFetchOrderById = (
  id: string,
  options?: { enabled?: boolean }
) =>
  useQuery({
    queryKey: ['order-details', id],
    queryFn: () => fetchOrderById(id),
    enabled: !!id && (options?.enabled ?? true)
  })

// =========================
// UPDATE ORDER STATUS
// =========================

const updateOrderStatus = async ({
  id,
  orderStatus
}: {
  id: string
  orderStatus: string
}) => {
  const response = await axiosInstance.put(
    `/orders/${id}`,
    {
      orderStatus
    }
  )

  return response.data
}

export const useUpdateOrderStatus = (
  options?: UseMutationOptions<
    any,
    AxiosError,
    {
      id: string
      orderStatus: string
    }
  >
) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: updateOrderStatus,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['orders']
      })
    },
    ...options
  })
}

// =========================
// DELETE ORDER
// =========================

const deleteOrder = async ({
  _id
}: DeleteOrderPayload): Promise<any> => {
  const response = await axiosInstance.delete(
    `/orders/${_id}`
  )

  return response.data
}

export const useDeleteOrder = (
  options?: UseMutationOptions<
    any,
    AxiosError,
    DeleteOrderPayload
  >
) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteOrder,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['orders']
      })
    },
    ...options
  })
}
