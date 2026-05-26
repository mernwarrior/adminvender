// src/pages/BlogList.tsx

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
import { useFetchBlogs, useDeleteBlog } from 'src/service/BlogService'
import { Blog } from 'src/types/BlogType'
import { useRouter } from 'next/router'
import toast from 'react-hot-toast'

const BlogList: React.FC = () => {
  const router = useRouter()

  const [params, setParams] = useState({ search: '', page: 1, limit: 10 })
  const debouncedParams = useDebounce(params, 300)

  const [menuAnchor, setMenuAnchor] = useState<null | HTMLElement>(null)
  const [activeRowId, setActiveRowId] = useState<string | null>(null)
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false)
  const [blogToDelete, setBlogToDelete] = useState<Blog | null>(null)

  const { data, isLoading, refetch } = useFetchBlogs(debouncedParams)

  const { mutate: deleteBlog, isPending: isDeleting } = useDeleteBlog({
    onSuccess: () => {
      toast.success('Blog deleted')
      setDeleteConfirmOpen(false)
      setBlogToDelete(null)
      refetch()
    },
    onError: err => {
      toast.error((err as any)?.response?.data?.message || 'Failed to delete')
    }
  })

  useEffect(() => {
    refetch()
  }, [debouncedParams, refetch])

  const handleMenuOpen = (e: React.MouseEvent<HTMLElement>, id: string) => {
    setMenuAnchor(e.currentTarget)
    setActiveRowId(id)
  }

  const handleMenuClose = () => {
    setMenuAnchor(null)
    setActiveRowId(null)
  }

  const handleEdit = (blog: Blog) => {
    handleMenuClose()
    router.push(`/blog/create/${blog._id}`)
  }

  const handleDeleteClick = (blog: Blog) => {
    handleMenuClose()
    setBlogToDelete(blog)
    setDeleteConfirmOpen(true)
  }

  const handleConfirmDelete = () => {
    if (blogToDelete?._id) {
      deleteBlog({ _id: blogToDelete._id })
    }
  }

  const columns: Column<Blog & { id: string }>[] = [
    { id: 'name', label: 'Title' },
    {
      id: 'description',
      label: 'Description',
      render: row => row.description?.trim() || 'N/A'
    },
    {
      id: 'date',
      label: 'Date',
      render: row => new Date(row.date).toLocaleDateString()
    },
    { id: 'type', label: 'Type' },
    {
      id: 'action',
      label: 'Action',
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
              <MenuItem onClick={() => handleEdit(row)}>
                <ListItemIcon>
                  <EditIcon fontSize='small' />
                </ListItemIcon>
                <ListItemText>Edit</ListItemText>
              </MenuItem>
              <MenuItem onClick={() => handleDeleteClick(row)}>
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

  const rows = (data?.data || []).map(blog => ({
    ...blog,
    id: blog._id
  }))

  return (
    <Paper elevation={3} sx={{ p: 4 }}>
      <Box mb={2}>
        <Typography variant='h5'>Blog Management</Typography>
        <Divider sx={{ my: 2 }} />
      </Box>
      <Box mb={2} display='flex' alignItems='center' gap={2} justifyContent='space-between'>
        <TextField
          label='Search by title'
          size='small'
          value={params.search}
          onChange={e => setParams(p => ({ ...p, search: e.target.value, page: 1 }))}
          sx={{ minWidth: 250 }}
        />
        <Button variant='contained' color='primary' onClick={() => router.push('/blog/create')}>
          Create Blog
        </Button>
      </Box>

      {isLoading ? (
        <CircularProgress />
      ) : (
        <DataTable
          columns={columns}
          rows={rows}
          loading={isLoading}
          page={params.page - 1}
          rowsPerPage={params.limit}
          totalCount={data?.totalCount || 0}
          onPageChange={(_, newPage) => setParams(p => ({ ...p, page: newPage + 1 }))}
          onRowsPerPageChange={e => setParams(p => ({ ...p, limit: +e.target.value, page: 1 }))}
        />
      )}

      <Dialog open={deleteConfirmOpen} onClose={() => setDeleteConfirmOpen(false)}>
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent sx={{ textAlign: 'center', pb: 1 }}>
          <Typography variant='body1' color='textSecondary' sx={{ mb: 2 }}>
            Are you sure you want to delete post
          </Typography>
          <Typography variant='h6' fontWeight={600}>
            “{blogToDelete?.name}”
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button
            variant='outlined'
            color='inherit'
            onClick={() => setDeleteConfirmOpen(false)}
            disabled={isDeleting}
            sx={{ px: 4 }}
          >
            Cancel
          </Button>
          <Button variant='contained' color='error' onClick={handleConfirmDelete} disabled={isDeleting} sx={{ px: 4 }}>
            {isDeleting ? 'Deleting…' : 'Delete'}
          </Button>
        </DialogActions>
      </Dialog>
    </Paper>
  )
}

export default BlogList
