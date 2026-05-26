import React, { useState, useEffect } from 'react'

import {
  Paper,
  Box,
  TextField,
  Typography,
  Divider,
  IconButton,
  CircularProgress,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button
} from '@mui/material'

import MoreVertIcon from '@mui/icons-material/MoreVert'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'

import useDebounce from 'src/@core/hooks/useDebounce'

import { DataTable, Column } from 'src/components/Table'

import {
  useFetchProducts,
  useDeleteProduct
} from 'src/service/ProductService'

import { Product } from 'src/types/ProductType'

import { useRouter } from 'next/router'

import toast from 'react-hot-toast'

import moment from 'moment'
import { BASE_IMAGE, BASE_URL } from 'src/configs/axios.config'


const ProductList: React.FC = () => {
  const router = useRouter()

  const [params, setParams] = useState({
    search: '',
    page: 1,
    limit: 10
  })

  const debouncedParams = useDebounce(params, 300)

  const [menuAnchor, setMenuAnchor] =
    useState<null | HTMLElement>(null)

  const [activeRowId, setActiveRowId] =
    useState<string | null>(null)

  const [deleteConfirmOpen, setDeleteConfirmOpen] =
    useState(false)

  const [productToDelete, setProductToDelete] =
    useState<Product | null>(null)

  const [imageModalOpen, setImageModalOpen] =
    useState(false)

  const [selectedImage, setSelectedImage] =
    useState('')

  const {
    data,
    isLoading,
    refetch
  } = useFetchProducts(debouncedParams)

  useEffect(() => {
    refetch()
  }, [debouncedParams, refetch])

  const handleOpenImage = (image: string) => {
    setSelectedImage(image)
    setImageModalOpen(true)
  }

  const handleCloseImage = () => {
    setSelectedImage('')
    setImageModalOpen(false)
  }

  const {
    mutate: deleteProduct,
    isPending: isDeleting
  } = useDeleteProduct({
    onSuccess: () => {
      toast.success('Product deleted')
      setDeleteConfirmOpen(false)
      setProductToDelete(null)
      refetch()
    },
    onError: err => {
      toast.error(
        (err as any)?.response?.data?.message ||
          'Failed to delete'
      )
    }
  })

  const handleMenuOpen = (
    e: React.MouseEvent<HTMLElement>,
    id: string
  ) => {
    setMenuAnchor(e.currentTarget)
    setActiveRowId(id)
  }

  const handleMenuClose = () => {
    setMenuAnchor(null)
    setActiveRowId(null)
  }

  const handleEdit = (product: Product) => {
    handleMenuClose()
   router.push(`/product/edit/${product._id}`)
  }

  const handleDeleteClick = (product: Product) => {
    handleMenuClose()
    setProductToDelete(product)
    setDeleteConfirmOpen(true)
  }

  const handleConfirmDelete = () => {
    if (productToDelete?._id) {
      deleteProduct({
        _id: productToDelete._id
      })
    }
  }

  const columns: Column<Product & { id: string }>[] = [
    {
      id: 'title',
      label: 'Title'
    },

    {
      id: 'category',
      label: 'Category'
    },

    {
      id: 'subCategory',
      label: 'Sub Category'
    },

    {
      id: 'brandTitle',
      label: 'Brand'
    },

    {
      id: 'amount',
      label: 'Amount'
    },

    {
      id: 'saleAmount',
      label: 'Sale Price'
    },

    {
      id: 'image',
      label: 'Image',
      render: row => (
        <img
         src={
  row.image.startsWith('http')
    ? row.image
    : `${BASE_IMAGE}/${row.image}`
}
          alt={row.title}
          style={{
            width: 50,
            height: 50,
            objectFit: 'cover',
            borderRadius: 4,
            cursor: 'pointer'
          }}
          onClick={() => handleOpenImage(row.image)}
        />
      )
    },

    {
      id: 'date',
      label: 'Date',
      render: row =>
        moment(row.createdAt).format(
          'D MMMM YYYY, h:mm A'
        )
    },

    {
      id: 'action',
      label: 'Action',
      render: row => (
        <>
          <IconButton
            size='small'
            onClick={e =>
              handleMenuOpen(e, row._id)
            }
          >
            <MoreVertIcon fontSize='small' />
          </IconButton>

          {activeRowId === row._id && (
            <Menu
              anchorEl={menuAnchor}
              open
              onClose={handleMenuClose}
            >
              <MenuItem
                onClick={() => handleEdit(row)}
              >
                <ListItemIcon>
                  <EditIcon fontSize='small' />
                </ListItemIcon>

                <ListItemText>
                  Edit
                </ListItemText>
              </MenuItem>

              <MenuItem
                onClick={() =>
                  handleDeleteClick(row)
                }
              >
                <ListItemIcon>
                  <DeleteIcon fontSize='small' />
                </ListItemIcon>

                <ListItemText>
                  Delete
                </ListItemText>
              </MenuItem>
            </Menu>
          )}
        </>
      )
    }
  ]

  const rows = (data?.data || []).map(product => ({
    ...product,
    id: product._id
  }))

  return (
    <Paper elevation={3} sx={{ p: 4 }}>
      <Box mb={2}>
        <Typography variant='h5'>
          Product Management
        </Typography>

        <Divider sx={{ my: 2 }} />
      </Box>

      <Box
        mb={2}
        display='flex'
        alignItems='center'
        gap={2}
        justifyContent='space-between'
      >
        <TextField
          label='Search Product'
          size='small'
          value={params.search}
          onChange={e =>
            setParams(p => ({
              ...p,
              search: e.target.value,
              page: 1
            }))
          }
          sx={{ minWidth: 250 }}
        />

        <Button
          variant='contained'
          onClick={() =>
            router.push('/product/create')
          }
        >
          Create Product
        </Button>
      </Box>

      {isLoading ? (
        <Box
          display='flex'
          justifyContent='center'
          mt={4}
        >
          <CircularProgress />
        </Box>
      ) : (
        <DataTable
          columns={columns}
          rows={rows}
          loading={isLoading}
          page={params.page - 1}
          rowsPerPage={params.limit}
          totalCount={data?.totalItems || 0}
          onPageChange={(_, newPage) =>
            setParams(p => ({
              ...p,
              page: newPage + 1
            }))
          }
          onRowsPerPageChange={e =>
            setParams(p => ({
              ...p,
              limit: +e.target.value,
              page: 1
            }))
          }
        />
      )}

      {/* IMAGE MODAL */}

      <Dialog
        open={imageModalOpen}
        onClose={handleCloseImage}
      >
        <img
          src={`${BASE_IMAGE}/${selectedImage}`}
          alt='Product'
          style={{
            maxWidth: '80vw',
            maxHeight: '80vh',
            objectFit: 'contain'
          }}
        />
      </Dialog>

      {/* DELETE MODAL */}

      <Dialog
        open={deleteConfirmOpen}
        onClose={() =>
          setDeleteConfirmOpen(false)
        }
      >
        <DialogTitle>
          Confirm Delete
        </DialogTitle>

        <DialogContent>
          Are you sure you want to delete
          this product?
        </DialogContent>

        <DialogActions>
          <Button
            onClick={() =>
              setDeleteConfirmOpen(false)
            }
          >
            Cancel
          </Button>

          <Button
            color='error'
            variant='contained'
            onClick={handleConfirmDelete}
            disabled={isDeleting}
          >
            {isDeleting
              ? 'Deleting...'
              : 'Delete'}
          </Button>
        </DialogActions>
      </Dialog>
    </Paper>
  )
}

export default ProductList
