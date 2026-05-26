import axios from 'src/configs/axios.config'
import { useQuery, useMutation } from '@tanstack/react-query'

import {
  CreateAnnouncementPayload,
  AnnouncementListResponse,
  CreateAnnouncementResponse,
  DeleteAnnouncementResponse
} from 'src/types/announcementType'

// -----------------------------
// ✅ API Requests
// -----------------------------

// GET: Fetch all announcements
const fetchAnnouncements = async (): Promise<AnnouncementListResponse> => {
  const res = await axios.get('/v2/listannouncements')
  
return res.data
}

// POST: Add a new announcement
const addAnnouncement = async (payload: CreateAnnouncementPayload): Promise<CreateAnnouncementResponse> => {
  const res = await axios.post('/v2/addannouncement', payload)
  
return res.data
}

// DELETE: Delete announcement by ID
const deleteAnnouncement = async (id: string): Promise<DeleteAnnouncementResponse> => {
  const res = await axios.delete(`/v2/deleteannouncement/${id}`)
  
return res.data
}

// -----------------------------
// ✅ React Query Hooks
// -----------------------------

// 🔄 Fetch Hook
export const useFetchAnnouncements = () => {
  return useQuery({
    queryKey: ['announcements'],
    queryFn: fetchAnnouncements
  })
}

// ➕ Add Hook
export const useAddAnnouncement = () => {
  return useMutation({
    mutationFn: addAnnouncement
  })
}

// ❌ Delete Hook
export const useDeleteAnnouncement = () => {
  return useMutation({
    mutationFn: deleteAnnouncement
  })
}
