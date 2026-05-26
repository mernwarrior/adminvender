import axios from 'src/configs/axios.config'
import { useQuery } from '@tanstack/react-query'
import { FundTransferParams } from 'src/types/transactionType'

// API defination
const fetchAffiliateTransactions = async (params: FundTransferParams) => {
  const res = await axios.get('v2/transactions/affiliates', { params })

  return res.data
}

const fetchFundTransferTransactions = async (params: FundTransferParams) => {
  try {
    const response = await axios.get('v2/transactions/fundtransfer', {
      params
    })

    return response.data
  } catch (error) {
    console.error('Error fetching fund transfer transactions:', error)
    throw error
  }
}

//Use Query Hooks
export const useFetchAffiliateTransactions = (params: FundTransferParams) => {
  return useQuery({
    queryKey: ['affiliate_transactions', params],
    queryFn: () => fetchAffiliateTransactions(params)
  })
}
export const useFetchFundTransferTransactions = (params: FundTransferParams) => {
  return useQuery({
    queryKey: ['fund_transfer_transactions', params],
    queryFn: () => fetchFundTransferTransactions(params)
  })
}
