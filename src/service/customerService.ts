// src/service/customerService.ts

import axiosInstance from 'src/configs/axios.config'
import { useQuery, useMutation } from '@tanstack/react-query'

import { UseMutationFunctionParams } from 'src/types/commin'
import { CustomerApiParams, CustomerListAPIRes } from 'src/types/customerType'

// 1. Get Customer List
const getCustomerList = async (params: CustomerApiParams): Promise<CustomerListAPIRes> => {
  const res = await axiosInstance.get('/user', { params })

  return res.data
}

//get customer Wallet
const getCustomerWallet = async (params: CustomerApiParams): Promise<CustomerListAPIRes> => {
  const res = await axiosInstance.get('/v2/customerwallets', { params })

  return res.data
}

// export const fetchCustomerExport = async () => {
//   const res = await axiosInstance.get('/v2/customers/export')

//   return res.data
// }
const updateUserStatus = async ({ id, status }: { id: string; status: string }) => {
  const res = await axiosInstance.patch(`/user/status/${id}`, {
    status
  })

  return res.data
}

export const useUpdateCustomerStatus = (params?: UseMutationFunctionParams) =>
  useMutation({
    mutationFn: updateUserStatus,
    ...params
  })

export async function fetchCustomerExport(filters: Partial<CustomerApiParams>) {
  const response = await axiosInstance.get('/v2/customers/export', { params: filters })

  return response.data
}


const deleteUser = async ({ id }: { id: string }) => {
  const res = await axiosInstance.patch(`/user/status/${id}`, {
    isDeleted: true
  })

  return res.data
}

export const useDeleteCustomer = (params?: UseMutationFunctionParams) =>
  useMutation({
    mutationFn: deleteUser,
    ...params
  })



export const useFetchCustomerList = (params: CustomerApiParams) => {
  return useQuery({
    queryKey: ['customer_list', params],
    queryFn: async () => getCustomerList(params)
  })
}
export const useFetchCustomerWallet = (params: CustomerApiParams) => {
  return useQuery({
    queryKey: ['customer_wallet', params],
    queryFn: async () => getCustomerWallet(params)
  })
}


// 2. Update Customer Status
const updateCustomerAccountStatus = async ({ status, id }: { status: string; id: string }): Promise<void> => {
  await axiosInstance.patch(`/v2/customers/${id}/status`, { action: status })
}

export const useUpdateCustomerAccountStatus = (params: UseMutationFunctionParams) =>
  useMutation({
    mutationFn: updateCustomerAccountStatus,
    ...params
  })

// 3. Login Customer and Generate Token
const loginCustomerAndGetToken = async (id: string): Promise<string> => {
  const res = await axiosInstance.post(`/v2/logincustomer/${id}`)

  return res.data?.token // Assuming { token: string }
}

export const useLoginCustomer = (params?: UseMutationFunctionParams) =>
  useMutation({
    mutationFn: loginCustomerAndGetToken,
    ...params
  })
