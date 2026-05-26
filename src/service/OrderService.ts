// src/service/OrderService.ts

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import axiosInstance from 'src/configs/axios.config'
import {
  Order,
  OrderListResponse
} from 'src/types/ordersTypes'

type FetchOrderParams = {
  search?: string
  page?: number
  limit?: number
  paymentMethod?: string
  orderStatus?: string
}

// GET ALL ORDERS
const fetchOrders = async (
  params: FetchOrderParams
): Promise<OrderListResponse> => {
  const response = await axiosInstance.get('/orders', {
    params: {
      page: params.page,
      limit: params.limit,
      keyword: params.search,
      paymentMethod: params.paymentMethod,
      orderStatus: params.orderStatus
    }
  })

  return response.data
}

// GET SINGLE ORDER
const fetchOrderById = async (
  id: string
): Promise<Order> => {
  const response = await axiosInstance.get(
    `/orders/${id}`
  )

  return response.data.data
}

// UPDATE ORDER STATUS
const updateOrderStatus = async ({
  id,
  orderStatus
}: {
  id: string
  orderStatus: string
}) => {
  const response = await axiosInstance.patch(
    `/orders/${id}/status`,
    {
      orderStatus
    }
  )

  return response.data
}

// CREATE ORDER
const createOrder = async (
  payload: Partial<Order>
) => {
  const response = await axiosInstance.post(
    '/orders',
    payload
  )

  return response.data
}

// HOOKS

export const useFetchOrders = (
  params: FetchOrderParams
) =>
  useQuery({
    queryKey: ['orders', params],
    queryFn: () => fetchOrders(params)
  })

export const useFetchOrderById = (
  id: string
) =>
  useQuery({
    queryKey: ['order', id],
    queryFn: () => fetchOrderById(id),
    enabled: !!id
  })

export const useUpdateOrderStatus = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: updateOrderStatus,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['orders']
      })
    }
  })
}

export const useCreateOrder = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createOrder,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['orders']
      })
    }
  })
}