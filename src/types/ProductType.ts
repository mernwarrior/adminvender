export interface Product {
  _id: string
  category: string
  subCategory: string
  title: string
  description: string
  stockId: string
  amount: number
  saleAmount: number
  image: string
  brandTitle: string
  createdAt: string
  updatedAt: string
}

export interface ProductListResponse {
  statusCode: number
  success: boolean
  message: string
  data: Product[]
  totalItems: number
  totalPages: number
  currentPage: number
  perPage: number
}

export type FetchProductParams = {
  page?: number
  limit?: number
  search?: string
  type?: number
}

export type DeleteProductPayload = {
  _id: string
}

export type AddProductPayload = {
  category: string
  subCategory: string
  title: string
  description: string
  stockId: string
  amount: number
  saleAmount: number
  brandTitle: string
  image: File | string | null
}
