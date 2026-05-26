import { useQuery, useMutation, useQueryClient, UseMutationOptions } from '@tanstack/react-query'
import axiosInstance from 'src/configs/axios.config'
import { AxiosError } from 'axios'
import { DeleteBlogPayload, AddBlogPayload, BlogListResponse, Blog } from 'src/types/BlogType'

// ✅ Add Blog
const addBlog = async (payload: AddBlogPayload | FormData): Promise<any> => {
  const isFormData = payload instanceof FormData

  const response = await axiosInstance.post('/v2/addblog', payload, {
    headers: {
      'Content-Type': isFormData ? 'multipart/form-data' : 'application/json'
    }
  })

  return response.data
}
export const useAddBlog = (options?: UseMutationOptions<any, AxiosError, AddBlogPayload | FormData>) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: addBlog,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blogs'] })
    },
    ...options
  })
}
type FetchBlogParams = {
  search?: string
  page?: number
  limit?: number
}

const fetchBlogs = async (params: FetchBlogParams): Promise<BlogListResponse> => {
  const response = await axiosInstance.get('/v2/allblogs', {
    params: {
      name: params.search,
      page: params.page,
      limit: params.limit
    }
  })

  return response.data
}

export const useFetchBlogs = (params: FetchBlogParams) =>
  useQuery({
    queryKey: ['blogs', params],
    queryFn: () => fetchBlogs(params)
  })

export const fetchBlogDetails = async (id: string): Promise<{ data: Blog }> => {
  const response = await axiosInstance.get(`/v2/blog/${id}`)

  return response.data
}

// 🔹 React Query Hook
export const useFetchBlogDetails = (id: string, options?: { enabled?: boolean }) =>
  useQuery({
    queryKey: ['blog-details', id],
    queryFn: () => fetchBlogDetails(id),
    enabled: !!id && (options?.enabled ?? true)
  })

// ✅ Edit Blog

const editBlog = async (payload: FormData): Promise<any> => {
  const _id = payload.get('_id')
  const response = await axiosInstance.put(`/v2/blog/update/${_id}`, payload, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })

  return response.data
}

export const useEditBlog = (options?: UseMutationOptions<any, AxiosError, FormData>) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: editBlog,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blogs'] })
    },
    ...options
  })
}

// ✅ Delete Blog
const deleteBlog = async ({ _id }: DeleteBlogPayload): Promise<any> => {
  const response = await axiosInstance.delete(`/v2/blog/delete/${_id}`)

  return response.data
}

export const useDeleteBlog = (options?: UseMutationOptions<any, AxiosError, DeleteBlogPayload>) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteBlog,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blogs'] })
    },
    ...options
  })
}
