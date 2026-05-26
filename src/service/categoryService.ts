import axios from 'src/configs/axios.config'
import { useQuery, useMutation } from '@tanstack/react-query'


import {
  CategoryPayload,
  CategoryListResponse,
  CreateCategoryResponse,
  DeleteCategoryResponse,
  CategoryResponse,
  CategoryByIdApiResponse
} from 'src/types/categoryType';
import axiosInstance from 'src/configs/axios.config';



// GET: Fetch all categories with pagination and optional keyword
const fetchCategories = async (params?: { page?: number; limit?: number; keyword?: string }): Promise<CategoryListResponse> => {
  const res = await axiosInstance.get('/category', { params })
  return res.data
}

// GET: Fetch category by ID
const fetchCategoryById = async (id: string): Promise<CategoryResponse> => {
  const res = await axiosInstance.get<CategoryByIdApiResponse>(`/category/${id}`)
  return res.data.data  // ✅ return only the category object
}

// POST: Add a new category
const addCategory = async (payload: FormData): Promise<CreateCategoryResponse> => {
  const res = await axiosInstance.post('/category', payload, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })
  return res.data
}

// PUT: Update category by ID
const updateCategory = async ({id, payload}: {id: string 
  payload: FormData}): Promise<CategoryResponse> => {
  const res = await axiosInstance.patch(`/category/${id}`, payload, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })
  return res.data
}

// DELETE: Delete category by ID
const deleteCategory = async (id: string): Promise<DeleteCategoryResponse> => {
  const res = await axiosInstance.delete(`/category/${id}`)
  return res.data
}



// -----------------------------
// ✅ React Query Hooks
// -----------------------------

// 🔄 Fetch all categories
export const useFetchCategories = (params?: { page?: number; limit?: number; keyword?: string }) => {
  return useQuery({
    queryKey: ['categories', params],
    queryFn: () => fetchCategories(params),
    // keepPreviousData: true
  })
}

// 🔄 Fetch category by ID
export const useFetchCategoryById = (id: string) => {
  return useQuery({
    queryKey: ['category', id],
    queryFn: () => fetchCategoryById(id),
    enabled: !!id,  // only fetch when id exists
  })
}
// ➕ Add category
export const useAddCategory = () => {
  return useMutation({
    mutationFn: (payload: CategoryPayload) => addCategory(payload)
  })
}

export const useUpdateCategory = () => {
  return useMutation({
    mutationFn: updateCategory
  })
}

// ❌ Delete category
export const useDeleteCategory = () => {
  return useMutation({
    mutationFn: deleteCategory
  })
}