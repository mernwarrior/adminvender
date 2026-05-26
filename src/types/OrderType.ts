// src/types/OrderType.ts

export interface Order {
  _id: string
  orderId: string
  userId: string
  raffleId: string
  ticketQuantity: number
  ticketIds: string[]
  amount: number
  paymentMethod: 'stripe' | 'payfast' | string
  paymentStatus: 'pending' | 'completed' | 'failed' | string
  createdAt: string
  updatedAt: string
}

export interface OrderListResponse {
  status: string
  message: string
  data: Order[]
  totalCount: number
  currentCount: number
  httpStatus: number
}