import React, { useState, useEffect } from 'react'
import {
  TextField,
  Box,
  Paper,
  Typography,
  Button,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from '@mui/material'
import { Delete, Add } from '@mui/icons-material'
import toast from 'react-hot-toast'

import { DataTable, Column } from 'src/components/Table'
import useDebounce from 'src/@core/hooks/useDebounce'
import { IconButton, Menu, MenuItem, ListItemIcon, ListItemText } from "@mui/material"
import MoreVertIcon from "@mui/icons-material/MoreVert"
import EditIcon from "@mui/icons-material/Edit"
import DeleteIcon from "@mui/icons-material/Delete"

import {
  useFetchCategories,
  useFetchCategoryById,
  useAddCategory,
  useUpdateCategory,
  useDeleteCategory
} from 'src/service/categoryService'

import { CategoryParams } from 'src/types/categoryType'
import moment from 'moment'
import ImageUpload from 'src/utils/ImageUpload'
import { BASE_URL } from 'src/configs/axios.config'

const CategoriesListPage: React.FC = () => {
  const [params, setParams] = useState<CategoryParams>({
    keyword: '',
    page: 1,
    limit: 10
  })
  const [search, setSearch] = useState('')
  const [name, setName] = useState('')
  const [openAddEdit, setOpenAddEdit] = useState(false)
  const [isEditMode, setIsEditMode] = useState(false)
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null)
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false)
  const [menuAnchor, setMenuAnchor] = useState<null | HTMLElement>(null)
  const [activeRowId, setActiveRowId] = useState<string | null>(null)
  const [categoryIdForEdit, setCategoryIdForEdit] = useState<string | null>(null)

  const debounceSearch = useDebounce(search, 300)
const [image, setImage] = useState<File | null>(null)
const [preview, setPreview] = useState<string>('') // for UI preview
  // Fetch categories with params
  const { data, isLoading, refetch } = useFetchCategories(params)

  // Fetch single category for edit modal
  const { data: categoryData } = useFetchCategoryById(categoryIdForEdit || '')

  const addMutation = useAddCategory()
  const updateMutation = useUpdateCategory()
  const deleteMutation = useDeleteCategory()

  // Update keyword in params when debounced search changes
  useEffect(() => {
    setParams(prev => ({ ...prev, keyword: debounceSearch, page: 1 }))
  }, [debounceSearch])

const handlePageChange = (event: unknown, newPage: number) => {
  setParams(prev => ({ ...prev, page: newPage + 1 }))
}

const handleRowsPerPageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
  setParams(prev => ({ ...prev, limit: parseInt(event.target.value), page: 1 }))
}
  // Update name field when edit category is fetched
useEffect(() => {
  if (categoryData) {
    setName(categoryData.name)

    setPreview(
      categoryData.image
        ? `${BASE_URL}/${categoryData.image}`
        : ''
    )

    setImage(null)
  }
}, [categoryData])

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, rowId: string) => {
    setMenuAnchor(event.currentTarget)
    setActiveRowId(rowId)
  }

  const handleMenuClose = () => {
    setMenuAnchor(null)
    setActiveRowId(null)
  }
const resetForm = () => {
  setName('')
  setImage(null)
  setPreview('')
  setOpenAddEdit(false)
  setSelectedCategoryId(null)
  setIsEditMode(false)
}

  const handleAddEditCategory = () => {
  if (!name.trim()) return

  const formData = new FormData()
  formData.append('name', name)

  if (image) {
    formData.append('image', image) // must match backend field
  }

  if (isEditMode && selectedCategoryId) {
    updateMutation.mutate(
      { id: selectedCategoryId, payload: formData },
      {
        onSuccess: () => {
          toast.success('Category updated successfully')
          resetForm()
          refetch()
        },
        onError: () => toast.error('Failed to update category')
      }
    )
  } else {
    addMutation.mutate(formData, {
      onSuccess: () => {
        toast.success('Category added successfully')
        resetForm()
        refetch()
      },
      onError: () => toast.error('Failed to add category')
    })
  }
}

  const handleEditClick = (id: string) => {
    setIsEditMode(true)
    setCategoryIdForEdit(id)
    setSelectedCategoryId(id)
    setOpenAddEdit(true)
  }

  const handleDeleteClick = (id: string) => {
    setSelectedCategoryId(id)
    setConfirmDeleteOpen(true)
  }

  const confirmDelete = () => {
    if (!selectedCategoryId) return
    deleteMutation.mutate(selectedCategoryId, {
      onSuccess: () => {
        toast.success('Category deleted successfully')
        setConfirmDeleteOpen(false)
        setSelectedCategoryId(null)
        refetch()
      },
      onError: () => toast.error('Failed to delete category')
    })
  }

  const columns: Column<any>[] = [
    { id: 'name', label: 'Category Name' },
   {
  id: 'image',
  label: 'Image',
  render: (row) => (
   <img
  src={row.image ? `${BASE_URL}/${row.image}` : '/images/placeholder.png'}
  alt="category"
  width={50}
  height={50}
  style={{ borderRadius: 6, objectFit: 'cover' }}
/>
  )
},
    {
          id: "createdAt",
          label: "Date",
          render: (row) => (
            <div style={{ width: "160px" }}>
              {moment(row.createdAt).format("DD MMM YYYY, hh:mm A")}
            </div>
          ),
        },
    {
      id: 'actions',
      label: 'Actions',
      render: row => (
        <>
          <IconButton size='small' onClick={e => handleMenuOpen(e, row._id)}>
            <MoreVertIcon fontSize='small' />
          </IconButton>
          {activeRowId === row._id && (
            <Menu
              anchorEl={menuAnchor}
              open
              onClose={handleMenuClose}
              anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
              transformOrigin={{ vertical: 'top', horizontal: 'right' }}
            >
              <MenuItem
                onClick={() => {
                  handleEditClick(row._id)
                  handleMenuClose()
                }}
              >
                <ListItemIcon>
                  <EditIcon fontSize='small' />
                </ListItemIcon>
                <ListItemText>Edit</ListItemText>
              </MenuItem>
              <MenuItem
                onClick={() => {
                  handleDeleteClick(row._id)
                  handleMenuClose()
                }}
              >
                <ListItemIcon>
                  <DeleteIcon fontSize='small' />
                </ListItemIcon>
                <ListItemText>Delete</ListItemText>
              </MenuItem>
            </Menu>
          )}
        </>
      )
    }
  ]

  return (
    <Paper sx={{ p: 4, borderRadius: 3, boxShadow: 3 }}>
      <Box mb={3}>
        <Typography variant='h5' fontWeight={600}>
          Category Management
        </Typography>
        <Divider sx={{ my: 2 }} />
      </Box>

      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3, flexWrap: 'wrap', gap: 2 }}>
        <TextField
          label='Search Categories'
          size='small'
          sx={{ minWidth: 250 }}
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <Button
          variant='contained'
          startIcon={<Add />}
          onClick={() => {
            setIsEditMode(false)
            setName('')
            setOpenAddEdit(true)
          }}
        >
          Add Category
        </Button>
      </Box>

    <DataTable
  columns={columns}
  rows={data?.data || []}
  loading={isLoading}
  page={params.page - 1}
  rowsPerPage={params.limit}
  totalCount={data?.totalCount || 0}
  onPageChange={handlePageChange}
  onRowsPerPageChange={handleRowsPerPageChange}
/>

      {/* Add/Edit Modal */}
      <Dialog open={openAddEdit} onClose={() => setOpenAddEdit(false)} fullWidth maxWidth='sm'>
        <DialogTitle>{isEditMode ? 'Edit Category' : 'Add New Category'}</DialogTitle>
       <DialogContent>
  <TextField
    label='Category Name'
    placeholder='Enter category name'
    fullWidth
    value={name}
    onChange={e => setName(e.target.value)}
    sx={{ mt: 2 }}
  />

  <Box mt={2}>
    <ImageUpload
      label="Category Image"
      file={image}
      preview={preview}
      onChange={(file, url) => {
        setImage(file)
        setPreview(url)
      }}
    />
  </Box>
</DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenAddEdit(false)}>Cancel</Button>
          <Button
            variant='contained'
            onClick={handleAddEditCategory}
            disabled={addMutation.isPending || updateMutation.isPending}
          >
            {isEditMode ? 'Update' : 'Save'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete Confirmation Modal */}
      <Dialog open={confirmDeleteOpen} onClose={() => setConfirmDeleteOpen(false)}>
        <DialogTitle>Confirm Deletion</DialogTitle>
        <DialogContent>
          <Typography>Are you sure you want to delete this category?</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmDeleteOpen(false)}>Cancel</Button>
          <Button
            variant='contained'
            color='error'
            onClick={confirmDelete}
            disabled={deleteMutation.isPending}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Paper>
  )
}

export default CategoriesListPage