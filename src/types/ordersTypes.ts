export interface OrderItem {
  productId: string
  title: string
  quantity: number
  price: number
  stockId: string
}

export interface Order {
  _id: string

  firstName: string
  lastName: string
  address: string
  mobile: string
  city: string
  pincode: string

  items: OrderItem[]

  totalAmount: number
  shippingCharge: number
  grandTotal: number

  orderDate: string
  orderStatus: string

  createdAt: string
  updatedAt: string
}

export interface OrderListResponse {
  success: boolean
  message: string
  data: Order[]
  totalCount: number
  currentCount: number
  httpStatus: number
}

export type FetchOrderParams = {
  page?: number
  limit?: number
  search?: string
}

export type DeleteOrderPayload = {
  _id: string
}
