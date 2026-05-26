'use client'

import React, { useEffect } from 'react'
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Grid,
  TextField,
  CircularProgress
} from '@mui/material'
import { useForm, Controller } from 'react-hook-form'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import toast from 'react-hot-toast'
import { useGetContactById, useEditContact } from 'src/service/contactService'

// Schema
const schema = yup.object({
  fullName: yup.string().required('Full Name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  phoneNo: yup.string().required('Phone No is required'),
  subject: yup.string().required('Subject is required'),
  message: yup.string().required('Message is required')
})

type ContactFormType = yup.InferType<typeof schema>

interface Props {
  open: boolean
  onClose: () => void
  contactId: string | null
  onSuccess?: () => void
}

const ContactEditModal: React.FC<Props> = ({ open, onClose, contactId, onSuccess }) => {
  const { data: contactData, isLoading: isFetchingContact } = useGetContactById(contactId || '', {
    enabled: !!contactId
  })

  const { mutate: editContact, isPending: isEditing } = useEditContact({
    onSuccess: () => {
      toast.success('Contact updated successfully!')
      onClose()
      onSuccess?.()
    },
    onError: (err: any) => {
      toast.error(err?.response?.data?.message || 'Failed to update')
    }
  })

  const { control, handleSubmit, reset } = useForm<ContactFormType>({
    defaultValues: {
      fullName: '',
      email: '',
      phoneNo: '',
      subject: '',
      message: ''
    },
    resolver: yupResolver(schema)
  })

  useEffect(() => {
    if (contactData) {
      reset({
        fullName: contactData.fullName,
        email: contactData.email,
        phoneNo: contactData.phoneNo,
        subject: contactData.subject,
        message: contactData.message
      })
    }
  }, [contactData, reset])

  const onSubmit = (data: ContactFormType) => {
    if (!contactId) return
    editContact({ id: contactId, data })
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth='sm'>
      <DialogTitle>Edit Contact</DialogTitle>
      <DialogContent>
        {isFetchingContact ? (
          <CircularProgress />
        ) : (
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <Controller
                  name='fullName'
                  control={control}
                  render={({ field }) => <TextField {...field} label='Full Name' fullWidth />}
                />
              </Grid>
              <Grid item xs={12}>
                <Controller
                  name='email'
                  control={control}
                  render={({ field }) => <TextField {...field} label='Email' fullWidth />}
                />
              </Grid>
              <Grid item xs={12}>
                <Controller
                  name='phoneNo'
                  control={control}
                  render={({ field }) => <TextField {...field} label='Phone No' fullWidth />}
                />
              </Grid>
              <Grid item xs={12}>
                <Controller
                  name='subject'
                  control={control}
                  render={({ field }) => <TextField {...field} label='Subject' fullWidth />}
                />
              </Grid>
              <Grid item xs={12}>
                <Controller
                  name='message'
                  control={control}
                  render={({ field }) => <TextField {...field} label='Message' fullWidth multiline rows={3} />}
                />
              </Grid>
            </Grid>
          </form>
        )}
      </DialogContent>
      <DialogActions>
        <Button variant='outlined' onClick={onClose} disabled={isEditing}>
          Cancel
        </Button>
        <Button variant='contained' onClick={handleSubmit(onSubmit)} disabled={isEditing}>
          {isEditing ? 'Updating…' : 'Update'}
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default ContactEditModal
