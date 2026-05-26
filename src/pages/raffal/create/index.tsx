'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/router'
import {
  Box,
  Button,
  Grid,
  Paper,
  TextField,
  Typography,
  CircularProgress
} from '@mui/material'

import { useFormik } from 'formik'
import * as Yup from 'yup'
import toast from 'react-hot-toast'
import { useCreateRaffal } from 'src/service/RaffalService'
import ImageUpload from 'src/utils/ImageUpload'
// import ImageUpload from 'src/components/ImageUpload'
// import { useCreateRaffal } from 'src/service/raffalService'

const RaffalCreatePage: React.FC = () => {
  const router = useRouter()

  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string>('')


  const validationSchema = Yup.object({
    title: Yup.string().required('Title required'),
    category: Yup.string().required('Category required'),
    description: Yup.string().required('Description required'),
    ticketPrice: Yup.number().required('Ticket price required'),
    totalTickets: Yup.number().required('Total tickets required'),
    maxTicketsPerUser: Yup.number().required('Max tickets per user required'),
    raffleStartDate: Yup.string().required('Start date required'),
    raffleEndDate: Yup.string().required('End date required')
  })

  const { mutate: createRaffal, isPending: isLoading } = useCreateRaffal({
    onSuccess: (result: any) => {
      toast.success(result?.response?.data?.message || 'Raffal created successfully')
      router.push('/raffal')
    },
    onError: (err: any) => {
      toast.error(err?.response?.data?.message || 'Failed to create raffal')
    }
  })

  const formik = useFormik({
    initialValues: {
      title: '',
      category: '',
      description: '',
      ticketPrice: '',
      totalTickets: '',
      maxTicketsPerUser: '',
      raffleStartDate: '',
      raffleEndDate: '',
      location: '',
      deliveryMethod: '',
      charityTag: '',
      // status: 'pending'
    },

    validationSchema,

    onSubmit: values => {
      const formData = new FormData()

      Object.entries(values).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as any)
        }
      })

      if (imageFile) formData.append('featureMedia', imageFile)

      createRaffal(formData)
    }
  })



  const handleImageChange = (file: File | null, preview: string) => {
    setImageFile(file)
    setImagePreview(preview)
  }
  return (
    <Paper elevation={3} sx={{ p: 4 }}>
      <Typography variant='h5' mb={3}>
        Create Raffal
      </Typography>

      <form onSubmit={formik.handleSubmit}>
        <Grid container spacing={4}>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label='Title'
              name='title'
              value={formik.values.title}
              onChange={formik.handleChange}
              error={!!formik.errors.title && !!formik.touched.title}
              helperText={formik.touched.title && formik.errors.title}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label='Category'
              name='category'
              value={formik.values.category}
              onChange={formik.handleChange}
              error={!!formik.errors.category && !!formik.touched.category}
              helperText={formik.touched.category && formik.errors.category}
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              fullWidth
              multiline
              rows={3}
              label='Description'
              name='description'
              value={formik.values.description}
              onChange={formik.handleChange}
              error={!!formik.errors.description && !!formik.touched.description}
              helperText={formik.touched.description && formik.errors.description}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label='Ticket Price'
              name='ticketPrice'
              type='number'
              value={formik.values.ticketPrice}
              onChange={formik.handleChange}
              error={!!formik.errors.ticketPrice && !!formik.touched.ticketPrice}
              helperText={formik.touched.ticketPrice && formik.errors.ticketPrice}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label='Total Tickets'
              name='totalTickets'
              type='number'
              value={formik.values.totalTickets}
              onChange={formik.handleChange}
              error={!!formik.errors.totalTickets && !!formik.touched.totalTickets}
              helperText={formik.touched.totalTickets && formik.errors.totalTickets}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label='Max Tickets Per User'
              name='maxTicketsPerUser'
              type='number'
              value={formik.values.maxTicketsPerUser}
              onChange={formik.handleChange}
              error={!!formik.errors.maxTicketsPerUser && !!formik.touched.maxTicketsPerUser}
              helperText={formik.touched.maxTicketsPerUser && formik.errors.maxTicketsPerUser}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label='Location'
              name='location'
              value={formik.values.location}
              onChange={formik.handleChange}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label='Delivery Method'
              name='deliveryMethod'
              value={formik.values.deliveryMethod}
              onChange={formik.handleChange}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label='Charity Tag'
              name='charityTag'
              value={formik.values.charityTag}
              onChange={formik.handleChange}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              type='datetime-local'
              label='Start Date'
              name='raffleStartDate'
              InputLabelProps={{ shrink: true }}
              value={formik.values.raffleStartDate}
              onChange={formik.handleChange}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              type='datetime-local'
              label='End Date'
              name='raffleEndDate'
              InputLabelProps={{ shrink: true }}
              value={formik.values.raffleEndDate}
              onChange={formik.handleChange}
            />
          </Grid>

          <Grid item xs={6}>



            <ImageUpload
              label="Upload Feature Image"
              file={imageFile}
              preview={imagePreview}
              onChange={handleImageChange}
              height={140}
            />
          </Grid>


          <Grid item xs={12}>
            <Box textAlign='right'>
              <Button variant='outlined' onClick={() => router.push('/raffal')}>
                Cancel
              </Button>

              &nbsp;&nbsp;

              <Button
                type='submit'
                variant='contained'
                disabled={isLoading}
                startIcon={isLoading ? <CircularProgress size={20} /> : null}
              >
                {isLoading ? 'Creating...' : 'Create Raffal'}
              </Button>
            </Box>
          </Grid>

        </Grid>
      </form>
    </Paper>
  )
}

export default RaffalCreatePage