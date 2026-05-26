// src/types/categoryType.ts

// Payload for creating/updating a category
export type CategoryPayload = FormData

// Response when creating a category
export interface CreateCategoryResponse {
  success: boolean
  message: string
  data: Category
}

// Response for a single category fetch
export interface CategoryResponse {
  success: boolean
  data: Category
}

export interface Category {
  _id: string
  name: string
  slug: string
  createdAt: string
  updatedAt: string
  __v: number
}

export interface CategoryListResponse {
  message: string
  status: string
  data: Category[]
  totalCount: number      
  currentCount: number  
}
// Response when deleting a category
export interface DeleteCategoryResponse {
  success: boolean
  message: string
}

export interface CategoryResponse {
  _id: string
  name: string
  slug: string
  image?:File
  createdAt: string
  updatedAt: string
  __v: number
}

export interface CategoryByIdApiResponse {
  message: string
  status: string
  data: CategoryResponse
}
export interface CategoryParams {
  keyword: string
  page: number
  limit: number
}