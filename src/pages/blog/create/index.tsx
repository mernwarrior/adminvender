'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/router'
import { Box, Button, Grid, Paper, TextField, Typography, MenuItem } from '@mui/material'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import toast from 'react-hot-toast'
import { useAddBlog } from 'src/service/BlogService'

const blogTypes = ['blog', 'news']

const BlogCreatePage: React.FC = () => {
  const router = useRouter()

  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string>('')

  // ✅ Validation schema outside to access imageFile
  const validationSchema = Yup.object({
    name: Yup.string().required('Title is required'),
    description: Yup.string().required('Description is required'),
    date: Yup.string().required('Date is required'),
    type: Yup.string().required('Type is required'),
    
 
    sortorder: Yup.string()
      .matches(/^(?!0$)\d*$/, 'Sort Order cannot be 0')
      .notRequired()
  })

  const { mutate: addBlog } = useAddBlog({
    onSuccess: () => {
      toast.success('Blog created successfully!')
      router.push('/blog')
    },
    onError: err => toast.error((err as any)?.response?.data?.message || 'Failed to create blog')
  })

  const formik = useFormik({
    initialValues: {
      name: '',
      description: '',
      date: '',
      type: '',
      image: '',
      link: '',
      youtubelink: '',
      sortorder: ''
    },
    validationSchema,
    onSubmit: values => {
      const formData = new FormData()
      Object.entries(values).forEach(([key, value]) => {
        if (key === 'sortorder' && !value) return
        formData.append(key, value)
      })
      if (imageFile) formData.append('image', imageFile)
      addBlog(formData as any)
    }
  })

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setImageFile(file)
      setImagePreview(URL.createObjectURL(file))
      formik.setFieldValue('image', '')
    }
  }

  return (
    <Paper elevation={3} sx={{ p: 4 }}>
      <Typography variant='h5' mb={3}>
        Create Blog
      </Typography>

      <form onSubmit={formik.handleSubmit}>
        <Grid container spacing={4}>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label='Title'
              name='name'
              value={formik.values.name}
              onChange={formik.handleChange}
              error={!!formik.touched.name && !!formik.errors.name}
              helperText={formik.touched.name && formik.errors.name}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label='Date'
              name='date'
              type='date'
              InputLabelProps={{ shrink: true }}
              value={formik.values.date}
              onChange={formik.handleChange}
              error={!!formik.touched.date && !!formik.errors.date}
              helperText={formik.touched.date && formik.errors.date}
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              fullWidth
              multiline
              rows={12}
              label='Description'
              name='description'
              value={formik.values.description}
              onChange={formik.handleChange}
              error={!!formik.touched.description && !!formik.errors.description}
              helperText={formik.touched.description && formik.errors.description}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              select
              label='Type'
              name='type'
              value={formik.values.type}
              onChange={formik.handleChange}
              error={!!formik.touched.type && !!formik.errors.type}
              helperText={formik.touched.type && formik.errors.type}
            >
              {blogTypes.map(opt => (
                <MenuItem key={opt} value={opt}>
                  {opt}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          {/* <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label='Link'
              name='link'
              value={formik.values.link}
              onChange={formik.handleChange}
              error={!!formik.touched.link && !!formik.errors.link}
              helperText={formik.touched.link && formik.errors.link}
            />
          </Grid> */}

      

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label='Sort Order'
              name='sortorder'
              type='number'
              value={formik.values.sortorder}
              onChange={formik.handleChange}
              error={!!formik.touched.sortorder && !!formik.errors.sortorder}
              helperText={formik.touched.sortorder && formik.errors.sortorder}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography variant='subtitle2' gutterBottom>
              Upload Image
            </Typography>
            <input type='file' accept='image/*' onChange={handleImageChange} />
            {imagePreview && (
              <Box mt={2}>
                <img src={imagePreview} alt='Preview' style={{ maxHeight: 100, borderRadius: 8 }} />
              </Box>
            )}
          </Grid>

          <Grid item xs={12}>
            <Box textAlign='right'>
              <Button variant='contained' color='error' onClick={() => router.push('/blog')}>
                Cancel
              </Button>
              &nbsp;&nbsp;&nbsp;
              <Button type='submit' variant='contained'>
                Create Blog
              </Button>
            </Box>
          </Grid>
        </Grid>
      </form>
    </Paper>
  )
}

export default BlogCreatePage
