'use client'

import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import { Box, Button, Grid, Paper, TextField, Typography, MenuItem, CircularProgress } from '@mui/material'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import toast from 'react-hot-toast'
import { useEditBlog, useFetchBlogDetails } from 'src/service/BlogService'

const blogTypes = ['blog', 'news']

const UpdateBlogPage: React.FC = () => {
  const router = useRouter()
  const { id } = router.query

  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string>('')

  const { data: blogDetails, isLoading: isBlogLoading } = useFetchBlogDetails(String(id), {
    enabled: Boolean(id)
  })

  const { mutate: editBlog } = useEditBlog({
    onSuccess: () => {
      toast.success('Blog updated successfully!')
      router.push('/blog')
    },
    onError: (err: unknown) => {
      const message =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message || 'Failed to update blog'
      toast.error(message)
    }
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
    enableReinitialize: true,
    validationSchema: Yup.object({
      name: Yup.string().required('Title is required'),
      description: Yup.string().required('Description is required'),
      date: Yup.string().required('Date is required'),
      type: Yup.string().required('Type is required'),
     
      sortorder: Yup.string()
        .matches(/^(?!0$)\d*$/, 'Sort Order cannot be 0')
        .notRequired()
    }),
    onSubmit: values => {
      const formData = new FormData()
      formData.append('_id', String(id))

      Object.entries(values).forEach(([key, value]) => {
        if (key === 'sortorder' && !value) return
        formData.append(key, value)
      })

      if (imageFile) {
        formData.append('image', imageFile)
      } else if (values.image) {
        formData.append('image', values.image)
      }

      editBlog(formData as any)
    }
  })

  useEffect(() => {
    if (blogDetails?.data) {
      const blog = blogDetails.data
      formik.setValues({
        name: blog.name || '',
        description: blog.description || '',
        date: blog.date?.split('T')[0] || '',
        type: blog.type || '',
        image: blog.image || '',
        link: blog.link || '',
        youtubelink: blog.youtubelink || '',
        sortorder: blog.sortorder !== undefined && blog.sortorder !== null ? String(blog.sortorder) : ''
      })

      if (blog.image) {
        setImagePreview(blog.image)
      }
    }
  }, [blogDetails])

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setImageFile(file)
      setImagePreview(URL.createObjectURL(file))
      formik.setFieldValue('image', '')
    }
  }

  if (isBlogLoading) return <CircularProgress />

  return (
    <Paper elevation={3} sx={{ p: 4 }}>
      <Typography variant='h5' mb={3}>
        Edit Blog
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
              <Button variant='outlined' color='error' onClick={() => router.push('/blog')}>
                Cancel
              </Button>
              &nbsp;&nbsp;&nbsp;
              <Button type='submit' variant='contained'>
                Update Blog
              </Button>
            </Box>
          </Grid>
        </Grid>
      </form>
    </Paper>
  )
}

export default UpdateBlogPage
