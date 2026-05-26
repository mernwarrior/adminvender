import React, { useState } from 'react'
import { Box, Button, Grid, Typography } from '@mui/material'
import toast from 'react-hot-toast'

const BannerPage: React.FC = () => {
  const [preview1, setPreview1] = useState('')
  const [preview2, setPreview2] = useState('')
  const [preview3, setPreview3] = useState('')

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, setPreview: (url: string) => void) => {
    const file = e.target.files?.[0]
    if (file) {
      setPreview(URL.createObjectURL(file))
    }
  }

  return (
    <>
      <br />
      <Grid container spacing={6}>
        {/* Banner 1 */}
        <Grid item xs={12}>
          <Box sx={{ border: '1px solid #ccc', borderRadius: 2, padding: 2 }}>
            <Grid container spacing={2} alignItems='center'>
              <Grid item xs={12} sm={4}>
                <Typography variant='subtitle2'>Banner 1</Typography>
              </Grid>
              <Grid item xs={12} sm={4}>
                <input type='file' accept='image/*' onChange={e => handleFileChange(e, setPreview1)} />
              </Grid>
              <Grid item xs={12} sm={4}>
                {preview1 && (
                  <Box>
                    <img
                      src={preview1}
                      alt='Preview'
                      style={{
                        width: '100%',
                        maxHeight: 200,
                        borderRadius: 8,
                        objectFit: 'cover'
                      }}
                    />
                  </Box>
                )}
              </Grid>
            </Grid>
          </Box>
        </Grid>

        {/* Banner 2 */}
        <Grid item xs={12}>
          <Box sx={{ border: '1px solid #ccc', borderRadius: 2, padding: 2 }}>
            <Grid container spacing={2} alignItems='center'>
              <Grid item xs={12} sm={4}>
                <Typography variant='subtitle2'>Banner 2</Typography>
              </Grid>
              <Grid item xs={12} sm={4}>
                <input type='file' accept='image/*' onChange={e => handleFileChange(e, setPreview2)} />
              </Grid>
              <Grid item xs={12} sm={4}>
                {preview2 && (
                  <Box>
                    <img
                      src={preview2}
                      alt='Preview'
                      style={{
                        width: '100%',
                        maxHeight: 200,
                        borderRadius: 8,
                        objectFit: 'cover'
                      }}
                    />
                  </Box>
                )}
              </Grid>
            </Grid>
          </Box>
        </Grid>

        {/* Banner 3 */}
        <Grid item xs={12}>
          <Box sx={{ border: '1px solid #ccc', borderRadius: 2, padding: 2 }}>
            <Grid container spacing={2} alignItems='center'>
              <Grid item xs={12} sm={4}>
                <Typography variant='subtitle2'>Banner 3</Typography>
              </Grid>
              <Grid item xs={12} sm={4}>
                <input type='file' accept='image/*' onChange={e => handleFileChange(e, setPreview3)} />
              </Grid>
              <Grid item xs={12} sm={4}>
                {preview3 && (
                  <Box>
                    <img
                      src={preview3}
                      alt='Preview'
                      style={{
                        width: '100%',
                        maxHeight: 200,
                        borderRadius: 8,
                        objectFit: 'cover'
                      }}
                    />
                  </Box>
                )}
              </Grid>
            </Grid>
          </Box>
        </Grid>

        {/* Submit button (optional) */}
        <Grid item xs={12}>
          <Box textAlign='right'>
            <Button variant='contained' onClick={() => toast.success('Banners uploaded')}>
              Update
            </Button>
          </Box>
        </Grid>
      </Grid>
    </>
  )
}

export default BannerPage
