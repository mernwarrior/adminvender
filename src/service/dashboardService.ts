
import axiosInstance from 'src/configs/axios.config'
import { useQuery } from '@tanstack/react-query'
import { DashboardDataType } from 'src/types/dashboardType'
 
// 1. API Call Function
const getDashboardData = async (): Promise<DashboardDataType> => {
  const res = await axiosInstance.get('/user/dash-stats')
 
  return res.data?.data
}
 
// 2. React Query Hook
export const useFetchDashboardData = () => {
  return useQuery({
    queryKey: ['dashboard_data'],
    queryFn: getDashboardData
  })
}
 