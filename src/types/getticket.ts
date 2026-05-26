// src/types/TicketType.ts

export interface Ticket {
  _id: string
  ticketNumber: string
  raffleId: string
  userId: string
  orderId: string
  isWinner: boolean
  status: 'pending' | 'approved' | 'rejected' | 'completed'
  createdAt: string
  updatedAt: string

  raffle: {
    _id: string
    title: string
    featureMedia: string
    raffleStartDate: string
    raffleEndDate: string
  }

  user: {
    _id: string
    firstName: string
    lastName: string
    email: string
    avatar: string
    userName: string
  }
}

export interface TicketListResponse {
  status: string
  message: string
  data: Ticket[]
  totalCount: number
  currentCount: number
  httpStatus: number
}