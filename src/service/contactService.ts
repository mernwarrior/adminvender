import { useQuery, useMutation, useQueryClient, UseMutationOptions } from '@tanstack/react-query'
import axiosInstance from 'src/configs/axios.config'
import { AxiosError } from 'axios'
import { Contact, ContactResponse } from 'src/types/contactType'



// ----------------------
// Fetch Contact List
// ----------------------
export interface FetchContactParams {
  page: number
  limit: number
  keyword?: string
}

export interface ContactListResponses {
  data: Contact[]
  totalCount: number
  page: number
  limit: number
  total: number
}

const fetchContacts = async (params: FetchContactParams): Promise<ContactListResponses> => {
  const response = await axiosInstance.get('/contact', {
    params: {
      page: params.page,
      limit: params.limit,
      keyword: params.keyword || ''
    }
  })

  const resData: ContactResponse = response.data

  return {
    data: resData?.data || [],
    totalCount: resData?.totalItems || 0,
    page: resData?.currentPage || 1,
    limit: resData?.perPage || 10,
    total: resData?.totalItems || 0
  }
}

export const useFetchContacts = (params: FetchContactParams) =>
  useQuery({
    queryKey: ['contacts', params],
    queryFn: () => fetchContacts(params)
  })

// ----------------------
// Get Contact By ID
// ----------------------
const fetchContactById = async (id: string): Promise<Contact> => {
  const response = await axiosInstance.get(`/contact/${id}`)

  return response.data.data // <-- only return the actual contact object
}

export const useGetContactById = (id: string, options?: { enabled?: boolean }) =>
  useQuery({
    queryKey: ['contact_details', id],
    queryFn: () => fetchContactById(id),
    enabled: !!id && (options?.enabled ?? true)
  })

// ----------------------
// Update Contact (PATCH)
// ----------------------
export interface UpdateContactPayload {
  id: string
  data: Partial<Contact>
}

const editContact = async (payload: UpdateContactPayload): Promise<any> => {
  const { id, data } = payload
  const response = await axiosInstance.patch(`/contact/${id}`, data, {
    headers: { 'Content-Type': 'application/json' }
  })

  return response.data
}

export const useEditContact = (options?: UseMutationOptions<any, AxiosError, UpdateContactPayload>) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: editContact,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contacts'] })
    },
    ...options
  })
}

// ----------------------
// Delete Contact
// ----------------------
export interface DeleteContactPayload {
  _id: string
}

const deleteContact = async ({ _id }: DeleteContactPayload): Promise<any> => {
  const response = await axiosInstance.delete(`/contact/${_id}`)

  return response.data
}

export const useDeleteContact = (options?: UseMutationOptions<any, AxiosError, DeleteContactPayload>) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteContact,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contacts'] })
    },
    ...options
  })
}
