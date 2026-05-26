// -----------------------------
// ✅ Types
// -----------------------------

export interface Announcement {
  _id: string
  text: string
  status: 'active' | 'inactive'
  createdAt: string
}

export interface CreateAnnouncementPayload {
  text: string
}

export interface AnnouncementListResponse {
  success: boolean
  data: Announcement[]
}

export interface CreateAnnouncementResponse {
  success: boolean
  message: string
}

export interface DeleteAnnouncementResponse {
  success: boolean
  message: string
}
