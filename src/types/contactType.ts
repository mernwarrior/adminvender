// ----------------------
// Contact item type
// ----------------------
export interface Contact {
  _id: string
  fullName: string
  email: string
  phoneNo: string
  subject: string
  message: string
  isDelete: boolean
  isResolved: boolean
  createdAt: string
  updatedAt: string
}

// ----------------------
// Contact list API response
// ----------------------
export interface ContactResponse {
  statusCode: number
  message: string
  data: Contact[]
  totalItems: number
  totalPages: number
  currentPage: number
  perPage: number
}

// ----------------------
// Payloads
// ----------------------

// ✅ For fetching contacts with pagination
export interface FetchContactParams {
  page: number
  limit: number
  keyword?: string
}

// ✅ For updating contact
export interface UpdateContactPayload {
  id: string
  data: Partial<Contact>
}

// ✅ For deleting contact
export interface DeleteContactPayload {
  _id: string
}

// ✅ Normalized response for list (used in React Query service)
export interface ContactListResponses {
  data: Contact[]
  totalCount: number
  page: number
  limit: number
  total: number
}
