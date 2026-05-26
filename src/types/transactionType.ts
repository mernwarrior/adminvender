export interface AffiliateTransaction {
  _id: string;
  level: number;
  amount: number;
  date: string;
  customerName: string;
  customerEmail: string;
  fromCustomerName: string;
  fromCustomerEmail: string;
}


export interface AffiliateTransactionResponse {
  success:string
  data: AffiliateTransaction[]
  totalCount: number
  page: number
  pages: number
  count: number
}


export interface FundTransferParams {
  search?: string;
  dateRange?: string;
  startDate?: string;
  endDate?: string;
  limit?: number;
  page?: number;
}


export interface FundTransferTransaction {
  _id: string;
  wallet: string;
  email: string;
  amount: number;
  status: string;
  date: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
  fromCustomerName: string;
  fromCustomerEmail: string;
  toCustomerName: string;
  toCustomerEmail: string;
}

export interface FundTransferApiResponse {
  success: boolean;
  message: string;
  data: FundTransferTransaction[];
  totalCount: number;
  page: number;
  pages: number;
  count: number;
}

