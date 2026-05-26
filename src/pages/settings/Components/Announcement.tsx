import React, { useState } from 'react'
import { Box, TextField, Button, Grid } from '@mui/material'
import toast from 'react-hot-toast'

const AnnouncementPage: React.FC = () => {
  const [description, setDescription] = useState('')

  const handleSubmit = () => {
    if (!description.trim()) {
      toast.error('Description is required')

      return
    }

    // Example: Send to API
    // await axiosInstance.post('/announcement', { description })

    toast.success('Announcement submitted!')
    setDescription('')
  }

  const handleReset = () => {
    setDescription('')
  }

  return (
    <>
      <br />
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <TextField
            fullWidth
            multiline
            rows={5}
            label='Announcement Description'
            placeholder='Enter announcement details...'
            value={description}
            onChange={e => setDescription(e.target.value)}
          />
        </Grid>

        <Grid item xs={12}>
          <Box textAlign='right'>
            <Button variant='outlined' color='secondary' onClick={handleReset} sx={{ mr: 2 }}>
              Reset
            </Button>
            <Button variant='contained' onClick={handleSubmit}>
              Update
            </Button>
          </Box>
        </Grid>
      </Grid>
    </>
  )
}

export default AnnouncementPage
