export interface Customer {
  _id: string
  firstname: string
  lastname: string
  email: string
  phone: string
  walletaddress: string
  customercode: string
  depositwallet: number
  stakingwallet: number
  affiliatewallet: number
  mthtwallet: number
  mthtdirect: number
  royaltywallet: number
  usdtBalance: number
  isAdmin: boolean
  firstdeposit: number
  mthtbalance: number
  withdrawlOtp: string | null
  dateofbirth: string // ISO string format (can be converted to `Date` if needed)
  sponsorId: string
  transactions: any[] // You can replace `any` with a specific `Transaction` interface if available
  createdAt: string // ISO string
  updatedAt: string // ISO string
  status: 'active' | 'inactive' | string // Add more statuses as needed
  fullName: string
  requestDate: string
  firstName:string;
  lastName:string;
  avatar:string;
  countryCode:string;
  phoneNo:string;
}

export interface CustomerApiParams {
  keyword: string
  page: number
  limit: number
  dateRange?: 'all' | 'today' | 'week' | 'month' | 'year' | 'custom'
  startDate?: string
  endDate?: string
}
export interface CustomerListAPIRes {
  success: string
  data: Customer[]
  totalCount: number
  totalPages: number
  page: number
  count: number
}