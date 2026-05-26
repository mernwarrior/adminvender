// ─── Single Withdrawal ────────────────────────────────────────────────────────

export interface Withdrawal {
  _id: string
  amount: number
  commission: number
status: 'pending' | 'approved' | 'approved' | 'rejected'
  email: string
  userName: string
  approvedAt?: string       // present when status === 'approved'
  rejectionReason?: string  // present when status === 'rejected'
}

// ─── API List Response ────────────────────────────────────────────────────────

export interface WithdrawalListResponse {
  status: string
  message: string
  httpStatus: number
  data: Withdrawal[]
  totalCount: number
  currentCount: number
}

// ─── Query Params ─────────────────────────────────────────────────────────────

export interface FetchWithdrawalParams {
  page?: number
  limit?: number
  date?: string
  startDate?: string
  endDate?: string
}
type ApprovalStatus = 'approved' | 'rejected'
export interface ApproveWithdrawalPayload {
  status: ApprovalStatus
  rejectionReason?: string
}