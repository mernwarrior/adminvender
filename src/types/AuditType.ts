// src/types/AuditType.ts

export interface AuditUser {
  _id: string
  firstName: string
  lastName: string
  email: string
  userName: string
}

export interface Audit {
  _id: string
  userId: string
  action: string
  changes: any
  ipAddress: string
  message: string
  userAgent: string
  createdAt: string
  updatedAt: string

  users: AuditUser
}

export interface AuditListResponse {
  message: string
  status: string
  data: Audit[]
  totalCount: number
  currentCount: number
}