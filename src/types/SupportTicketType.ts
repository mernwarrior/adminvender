export interface Customer {
  id: string
  name: string
  email: string
}

export interface SupportTicket {
  _id: string
  customer: {
    name: string
    email: string
  }
  category: string
  subcategory: string
  message: string
  status: 'Open' | 'Closed' | 'Pending' | 'In Progress' | 'resolved'
  createdAt: string
  unreadSupportReplies?: number
}

export interface SupportTicketResponse {
  success: boolean
  data: SupportTicket[]
  search?: string
  totalCount: number
  count: number
  page: number
  limit: number
  totalPages: number
  unreadSupportReplies?: number
}
export interface SupportTicketParams {
  search?: string
  page: number
  limit: number
}
