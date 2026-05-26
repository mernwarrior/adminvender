import { useQuery, useMutation, useQueryClient, UseMutationOptions } from '@tanstack/react-query'
import axiosInstance from 'src/configs/axios.config'
import { AxiosError } from 'axios'

import {
  Product,
  ProductListResponse,
  FetchProductParams,
  AddProductPayload,
  DeleteProductPayload
} from 'src/types/ProductType'

// =========================
// ADD PRODUCT
// =========================

const addProduct = async (payload: AddProductPayload | FormData): Promise<any> => {
  const isFormData = payload instanceof FormData

  const response = await axiosInstance.post('/product', payload, {
    headers: {
      'Content-Type': isFormData ? 'multipart/form-data' : 'application/json'
    }
  })

  return response.data
}

export const useAddProduct = (
  options?: UseMutationOptions<any, AxiosError, AddProductPayload | FormData>
) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: addProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] })
    },
    ...options
  })
}

// =========================
// FETCH PRODUCTS
// =========================

const fetchProducts = async (
  params: FetchProductParams
): Promise<ProductListResponse> => {
  const response = await axiosInstance.get('/product', {
    params: {
      search: params.search,
      page: params.page,
      limit: params.limit,
      type: params.type
    }
  })

  return response.data
}

export const useFetchProducts = (params: FetchProductParams) =>
  useQuery({
    queryKey: ['products', params],
    queryFn: () => fetchProducts(params)
  })

// =========================
// FETCH PRODUCT BY ID
// =========================

const fetchProductById = async (
  id: string
): Promise<{ data: Product }> => {
  const response = await axiosInstance.get(`/product/${id}`)

  return response.data
}

export const useFetchProductById = (
  id: string,
  options?: { enabled?: boolean }
) =>
  useQuery({
    queryKey: ['product-details', id],
    queryFn: () => fetchProductById(id),
    enabled: !!id && (options?.enabled ?? true)
  })

// =========================
// UPDATE PRODUCT
// =========================

const updateProduct = async ({
  id,
  payload
}: {
  id: string
  payload: FormData
}): Promise<any> => {
  const response = await axiosInstance.patch(`/product/${id}`, payload, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })

  return response.data
}

export const useUpdateProduct = (
  options?: UseMutationOptions<any, AxiosError, { id: string; payload: FormData }>
) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: updateProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] })
    },
    ...options
  })
}

// =========================
// DELETE PRODUCT
// =========================

const deleteProduct = async ({
  _id
}: DeleteProductPayload): Promise<any> => {
  const response = await axiosInstance.delete(`/product/${_id}`)

  return response.data
}

export const useDeleteProduct = (
  options?: UseMutationOptions<any, AxiosError, DeleteProductPayload>
) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] })
    },
    ...options
  })
}
