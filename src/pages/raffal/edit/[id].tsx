'use client'

import React, { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/router'
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  TextField,
  Typography,
  CircularProgress
} from '@mui/material'

import { useFormik } from 'formik'
import * as Yup from 'yup'
import toast from 'react-hot-toast'

import { fetchCategories, useFetchRaffalbyId, useUpdateRaffal } from 'src/service/RaffalService'
// import { fetchCategories } from 'src/service/CategoryService' // adjust path
import ImageUpload from 'src/utils/ImageUpload'
import { BASE_URL } from 'src/configs/axios.config'

const STATUS_OPTIONS = ['approved', 'pending', 'rejected', 'ended','completed'] as const
type RaffalStatus = (typeof STATUS_OPTIONS)[number]

const UpdateRaffalPage: React.FC = () => {
  const router = useRouter()

const id = typeof router.query.id === 'string' ? router.query.id : ''
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string>('')
  const [categories, setCategories] = useState<{ _id: string; name: string }[]>([])
  const [rejectModalOpen, setRejectModalOpen] = useState(false)
  const [rejectReason, setRejectReason] = useState('')

  // ─── API Hooks ───────────────────────────────────────────────────────────────
  const { data: raffalDetails, isLoading } = useFetchRaffalbyId(String(id), {
    enabled: Boolean(id)
  })

  const { mutate: updateRaffal, isPending: isUpdating } = useUpdateRaffal({
    onSuccess: () => {
      toast.success('Raffal updated successfully')
      router.push('/raffal')
    },
    onError: (err: any) => {
      toast.error(err?.response?.data?.message || 'Failed to update raffal')
    }
  })

  // ─── Fetch categories ─────────────────────────────────────────────────────────
  useEffect(() => {
    fetchCategories()
      .then((res: any) => setCategories(res?.data || []))
      .catch(() => toast.error('Failed to load categories'))
  }, [])

  // ─── Set image preview when data loads ───────────────────────────────────────
  useEffect(() => {
    const featureMedia = raffalDetails?.data?.featureMedia
    if (featureMedia) {
      setImagePreview(`${BASE_URL}/${featureMedia}`)
    }
  }, [raffalDetails?.data?.featureMedia])


  const d = raffalDetails?.data

  const formik = useFormik({
    enableReinitialize: true,

   initialValues: {
  title: d?.title ?? '',
  category:
  typeof d?.category === "string"
    ? d.category
    : (d?.category as any)?._id ?? '',
  description: d?.description ?? '',
  ticketPrice: d?.ticketPrice?.toString() ?? '',
  totalTickets: d?.totalTickets?.toString() ?? '',
  maxTicketsPerUser: d?.maxTicketsPerUser?.toString() ?? '',
  raffleStartDate: d?.raffleStartDate?.slice(0, 16) ?? '',
  raffleEndDate: d?.raffleEndDate?.slice(0, 16) ?? '',
  location: d?.location ?? '',
  deliveryMethod: d?.deliveryMethod ?? '',
  charityTag: d?.charityTag ?? '',
  status: (d?.status ?? '') as RaffalStatus
},

    validationSchema: Yup.object({
      title: Yup.string().required('Title required'),
      description: Yup.string().required('Description required'),
      ticketPrice: Yup.number().required('Ticket price required'),
      totalTickets: Yup.number().required('Total tickets required')
    }),

    onSubmit: values => {
      doUpdate(values.status)
    }
  })

  // Keep latest values accessible inside callbacks without stale closure
  const latestValues = useRef(formik.values)
  useEffect(() => {
    latestValues.current = formik.values
  }, [formik.values])

  // ─── Submit helper ────────────────────────────────────────────────────────────
const doUpdate = (status: RaffalStatus, reason?: string) => {
  if (!id) return

  const payload: any = {
    status
  }

  if (status === 'rejected' && reason) {
    payload.rejectionReason = reason
  }

  updateRaffal({
    id,
    data: payload
  })
}
  // ─── Status change handler ────────────────────────────────────────────────────
  const handleStatusChange = (newStatus: RaffalStatus) => {
    if (newStatus === 'rejected') {
      setRejectReason('')
      setRejectModalOpen(true)
    } else {
      formik.setFieldValue('status', newStatus)
    }
  }

  // ─── Reject modal confirm ─────────────────────────────────────────────────────
  const handleRejectConfirm = () => {
    if (!rejectReason.trim()) {
      toast.error('Please enter a rejection reason')
      return
    }
    formik.setFieldValue('status', 'rejected')
    setRejectModalOpen(false)
    doUpdate('rejected', rejectReason)
  }

  // ─── Loading state ────────────────────────────────────────────────────────────
  if (isLoading) {
    return (
      <Box display='flex' justifyContent='center' alignItems='center' minHeight='50vh'>
        <CircularProgress />
      </Box>
    )
  }

  // ─── Shared readonly props ────────────────────────────────────────────────────
  const readOnly = {
    InputProps: { readOnly: true },
    sx: { '& .MuiInputBase-input': { cursor: 'default' } }
  } as const

  return (
    <Paper elevation={3} sx={{ p: 4 }}>
      <Typography variant='h5' mb={3}>
        Edit Raffal
      </Typography>

      <form onSubmit={formik.handleSubmit}>
        <Grid container spacing={4}>

          {/* Title */}
          <Grid item xs={12} sm={6}>
            <TextField fullWidth label='Title' value={formik.values.title} {...readOnly} />
          </Grid>

          {/* Category — readonly dropdown */}
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth>
              <InputLabel>Category</InputLabel>
              <Select label='Category' value={formik.values.category} disabled>
                {categories.map(cat => (
                  <MenuItem key={cat._id} value={cat._id}>
                    {cat.name}
                  </MenuItem>
                ))}
                {/* Fallback if categories haven't loaded yet */}
                {!categories.find(c => c._id === formik.values.category) &&
                  formik.values.category && (
                    <MenuItem value={formik.values.category}>
                      {formik.values.category}
                    </MenuItem>
                  )}
              </Select>
            </FormControl>
          </Grid>

          {/* Description */}
        <Grid item xs={12}>
  <Typography variant="subtitle2" sx={{ mb: 1 }}>
    Description
  </Typography>

  <Box
    sx={{
      border: "1px solid #ccc",
      borderRadius: "6px",
      padding: "12px",
      minHeight: "100px",
      backgroundColor: "#fafafa"
    }}
    dangerouslySetInnerHTML={{ __html: formik.values.description || "" }}
  />
</Grid>

          {/* Ticket Price */}
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label='Ticket Price'
              type='number'
              value={formik.values.ticketPrice}
              {...readOnly}
            />
          </Grid>

          {/* Total Tickets */}
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label='Total Tickets'
              type='number'
              value={formik.values.totalTickets}
              {...readOnly}
            />
          </Grid>

          {/* Max Tickets Per User */}
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label='Max Tickets Per User'
              type='number'
              value={formik.values.maxTicketsPerUser}
              {...readOnly}
            />
          </Grid>

          {/* Location */}
          <Grid item xs={12} sm={6}>
            <TextField fullWidth label='Location' value={formik.values.location} {...readOnly} />
          </Grid>

          {/* Delivery Method */}
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label='Delivery Method'
              value={formik.values.deliveryMethod}
              {...readOnly}
            />
          </Grid>

          {/* Charity Tag */}
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label='Charity Tag'
              value={formik.values.charityTag}
              {...readOnly}
            />
          </Grid>

          {/* Start Date */}
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              type='datetime-local'
              label='Start Date'
              InputLabelProps={{ shrink: true }}
              value={formik.values.raffleStartDate}
              {...readOnly}
            />
          </Grid>

          {/* End Date */}
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              type='datetime-local'
              label='End Date'
              InputLabelProps={{ shrink: true }}
              value={formik.values.raffleEndDate}
              {...readOnly}
            />
          </Grid>

          {/* ✅ Status — only editable field */}
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth>
              <InputLabel>Status</InputLabel>
              <Select
                label='Status'
                value={formik.values.status}
                onChange={e => handleStatusChange(e.target.value as RaffalStatus)}
              >
                {STATUS_OPTIONS.map(s => (
                  <MenuItem key={s} value={s} sx={{ textTransform: 'capitalize' }}>
                    {s.charAt(0).toUpperCase() + s.slice(1)}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          {/* Feature Image */}
          <Grid item xs={12}>
            <ImageUpload
  label='Feature Image'
  file={imageFile}
  preview={imagePreview}
  height={140}
  disabled
/>
          </Grid>

          {/* Actions */}
          <Grid item xs={12}>
            <Box textAlign='right'>
              <Button variant='outlined' onClick={() => router.push('/raffal')}>
                Cancel
              </Button>
              &nbsp;&nbsp;
              <Button
                type='submit'
                variant='contained'
                disabled={isUpdating}
                startIcon={isUpdating ? <CircularProgress size={20} /> : null}
              >
                {isUpdating ? 'Updating...' : 'Update Raffal'}
              </Button>
            </Box>
          </Grid>

        </Grid>
      </form>

      {/* ✅ Reject Reason Modal */}
      <Dialog
        open={rejectModalOpen}
        onClose={() => setRejectModalOpen(false)}
        fullWidth
        maxWidth='sm'
      >
        <DialogTitle>Rejection Reason</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            fullWidth
            multiline
            rows={3}
            label='Enter reason for rejection'
            value={rejectReason}
            onChange={e => setRejectReason(e.target.value)}
            sx={{ mt: 1 }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setRejectModalOpen(false)} variant='outlined'>
            Cancel
          </Button>
          <Button
            onClick={handleRejectConfirm}
            variant='contained'
            color='error'
            disabled={isUpdating}
            startIcon={isUpdating ? <CircularProgress size={18} /> : null}
          >
            {isUpdating ? 'Updating...' : 'Confirm Reject'}
          </Button>
        </DialogActions>
      </Dialog>
    </Paper>
  )
}

export default UpdateRaffalPage