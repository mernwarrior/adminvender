'use client'

import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/router'

import {
  Box,
  Button,
  Grid,
  Paper,
  TextField,
  Typography,
  InputLabel
} from '@mui/material'

import { useForm, Controller } from 'react-hook-form'

import * as Yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'

import toast from 'react-hot-toast'

import {
  useAddProduct,
  useFetchProductById,
  useUpdateProduct
} from 'src/service/ProductService'

import { AddProductPayload } from 'src/types/ProductType'

import CloudUploadIcon from '@mui/icons-material/CloudUpload'

import Image from 'next/image'

// =======================
// VALIDATION
// =======================

const validationSchema = Yup.object().shape({
  category: Yup.string().required('Category is required'),
  subCategory: Yup.string().required('Sub Category is required'),
  title: Yup.string().required('Title is required'),
  description: Yup.string().required('Description is required'),
  stockId: Yup.string().required('Stock ID is required'),
  amount: Yup.number().required('Amount is required'),
  saleAmount: Yup.number().required('Sale Amount is required'),
  brandTitle: Yup.string().required('Brand Title is required')
})

const ProductCreatePage: React.FC = () => {
  const router = useRouter()
const { id } = router.query

const isEdit = router.isReady && !!id

  const [imagePreview, setImagePreview] = useState<string | null>(null)

  const {
    control,
    handleSubmit,
    reset,
    setValue,
    formState: { errors }
  } = useForm<AddProductPayload>({
    defaultValues: {
      category: '',
      subCategory: '',
      title: '',
      description: '',
      stockId: '',
      amount: 0,
      saleAmount: 0,
      brandTitle: '',
      image: null
    },
    resolver: yupResolver(validationSchema)
  })

  // =======================
  // FETCH PRODUCT
  // =======================

  const { data: productData } = useFetchProductById(id as string, {
    enabled: isEdit
  })

useEffect(() => {
  if (!productData?.data) return

  const product = productData.data

  reset({
    category: product.category,
    subCategory: product.subCategory,
    title: product.title,
    description: product.description,
    stockId: product.stockId,
    amount: product.amount,
    saleAmount: product.saleAmount,
    brandTitle: product.brandTitle,
    image: product.image
  })

  setImagePreview(product.image)
}, [productData, reset])
  // =======================
  // ADD PRODUCT
  // =======================

  const { mutate: saveProduct } = useAddProduct({
    onSuccess: () => {
      toast.success('Product created successfully')
      router.push('/product')
    },
    onError: err => {
      toast.error(
        (err as any)?.response?.data?.message || 'Failed to create product'
      )
    }
  })

  // =======================
  // UPDATE PRODUCT
  // =======================

  const { mutate: updateProduct } = useUpdateProduct({
    onSuccess: () => {
      toast.success('Product updated successfully')
      router.push('/product')
    },
    onError: err => {
      toast.error(
        (err as any)?.response?.data?.message || 'Failed to update product'
      )
    }
  })

  // =======================
  // SUBMIT
  // =======================

  const onSubmit = (formData: AddProductPayload) => {
    const payload = new FormData()

    payload.append('category', formData.category)
    payload.append('subCategory', formData.subCategory)
    payload.append('title', formData.title)
    payload.append('description', formData.description)
    payload.append('stockId', formData.stockId)
    payload.append('amount', String(formData.amount))
    payload.append('saleAmount', String(formData.saleAmount))
    payload.append('brandTitle', formData.brandTitle)

    if (formData.image instanceof File) {
      payload.append('image', formData.image)
    }

    if (isEdit) {
      updateProduct({
        id: id as string,
        payload
      })
    } else {
      saveProduct(payload)
    }
  }

  return (
    <Paper elevation={3} sx={{ p: 4 }}>
      <Typography variant='h5' mb={3}>
        {isEdit ? 'Update Product' : 'Create Product'}
      </Typography>

      <form onSubmit={handleSubmit(onSubmit)}>
        <Grid container spacing={4}>

          <Grid item xs={12} sm={6}>
            <Controller
              name='category'
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  label='Category'
                  error={!!errors.category}
                  helperText={errors.category?.message}
                />
              )}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <Controller
              name='subCategory'
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  label='Sub Category'
                  error={!!errors.subCategory}
                  helperText={errors.subCategory?.message}
                />
              )}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <Controller
              name='title'
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  label='Title'
                  error={!!errors.title}
                  helperText={errors.title?.message}
                />
              )}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <Controller
              name='brandTitle'
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  label='Brand Title'
                  error={!!errors.brandTitle}
                  helperText={errors.brandTitle?.message}
                />
              )}
            />
          </Grid>

          <Grid item xs={12}>
            <Controller
              name='description'
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  multiline
                  rows={4}
                  label='Description'
                  error={!!errors.description}
                  helperText={errors.description?.message}
                />
              )}
            />
          </Grid>

          <Grid item xs={12} sm={4}>
            <Controller
              name='stockId'
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  label='Stock ID'
                  error={!!errors.stockId}
                  helperText={errors.stockId?.message}
                />
              )}
            />
          </Grid>

          <Grid item xs={12} sm={4}>
            <Controller
              name='amount'
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  type='number'
                  label='Amount'
                  error={!!errors.amount}
                  helperText={errors.amount?.message}
                />
              )}
            />
          </Grid>

          <Grid item xs={12} sm={4}>
            <Controller
              name='saleAmount'
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  type='number'
                  label='Sale Amount'
                  error={!!errors.saleAmount}
                  helperText={errors.saleAmount?.message}
                />
              )}
            />
          </Grid>

          {/* IMAGE */}

          <Grid item xs={12} sm={6}>
            <Controller
              name='image'
              control={control}
              render={({ field }) => (
                <>
                  <InputLabel sx={{ mb: 1 }}>
                    Upload Product Image
                  </InputLabel>

                  <Box
                    display='flex'
                    gap={2}
                    alignItems='center'
                    sx={{
                      border: '1px dashed #ccc',
                      borderRadius: 2,
                      p: 2,
                      height: 180,
                      width: '100%',
                      bgcolor: '#fafafa'
                    }}
                  >
                    <Box
                      flex={1}
                      height='100%'
                      display='flex'
                      flexDirection='column'
                      justifyContent='center'
                      alignItems='center'
                    >
                      <Button
                        component='label'
                        variant='outlined'
                        startIcon={<CloudUploadIcon />}
                        sx={{ width: '100%' }}
                      >
                        Choose File

                        <input
                          hidden
                          type='file'
                          accept='image/*'
                          onChange={e => {
                            const file = e.target.files?.[0]

                            if (file) {
                              field.onChange(file)

                              setValue('image', file)

                              setImagePreview(
                                URL.createObjectURL(file)
                              )
                            }
                          }}
                        />
                      </Button>

                      <Typography variant='caption' mt={1}>
                        {field.value instanceof File
                          ? field.value.name
                          : typeof field.value === 'string'
                          ? field.value.split('/').pop()
                          : 'No file chosen'}
                      </Typography>
                    </Box>

                    {imagePreview && (
                      <Box
                        flex={1}
                        height='100%'
                        display='flex'
                        justifyContent='center'
                        alignItems='center'
                      >
                        <Image
                          src={imagePreview}
                          alt='Preview'
                          width={150}
                          height={150}
                          style={{
                            objectFit: 'contain',
                            borderRadius: 8
                          }}
                        />
                      </Box>
                    )}
                  </Box>
                </>
              )}
            />
          </Grid>

          {/* BUTTONS */}

          <Grid item xs={12}>
            <Box textAlign='right'>
              <Button
                variant='contained'
                color='error'
                onClick={() => router.push('/product')}
              >
                Cancel
              </Button>

              &nbsp;&nbsp;&nbsp;

              <Button type='submit' variant='contained'>
                {isEdit ? 'Update Product' : 'Save Product'}
              </Button>
            </Box>
          </Grid>
        </Grid>
      </form>
    </Paper>
  )
}

export default ProductCreatePage
