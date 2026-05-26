import React, { useState } from 'react'
import {
  TextField,
  Box,
  Paper,
  Typography,
  Button,
  Divider,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from '@mui/material'
import { Delete, Add } from '@mui/icons-material'
import toast from 'react-hot-toast'

import { DataTable, Column } from 'src/components/Table'
import useDebounce from 'src/@core/hooks/useDebounce'

import { useFetchAnnouncements, useAddAnnouncement, useDeleteAnnouncement } from 'src/service/announcementService'

const AnnouncementsListPage: React.FC = () => {
  const [search, setSearch] = useState('')
  const [text, setText] = useState('')
  const [openAdd, setOpenAdd] = useState(false)
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false)
  const [selectedAnnouncementId, setSelectedAnnouncementId] = useState<string | null>(null)

  const debounceSearch = useDebounce(search, 300)
  const { data, isLoading, refetch } = useFetchAnnouncements()
  const addMutation = useAddAnnouncement()
  const deleteMutation = useDeleteAnnouncement()

  const filteredRows = (data?.data || []).filter(item => item.text.toLowerCase().includes(debounceSearch.toLowerCase()))

  const handleAddAnnouncement = () => {
    if (!text.trim()) return
    addMutation.mutate(
      { text },
      {
        onSuccess: () => {
          setText('')
          setOpenAdd(false)
          refetch()
          toast.success('Announcement added successfully')
        },
        onError: () => {
          toast.error('Failed to add announcement')
        }
      }
    )
  }

  const handleDeleteClick = (id: string) => {
    setSelectedAnnouncementId(id)
    setConfirmDeleteOpen(true)
  }

  const confirmDelete = () => {
    if (!selectedAnnouncementId) return

    deleteMutation.mutate(selectedAnnouncementId, {
      onSuccess: () => {
        refetch()
        setConfirmDeleteOpen(false)
        setSelectedAnnouncementId(null)
        toast.success('Announcement deleted successfully')
      },
      onError: () => {
        toast.error('Failed to delete announcement')
      }
    })
  }

  const columns: Column<any>[] = [
    { id: 'text', label: 'Announcement' },
    {
      id: 'status',
      label: 'Status',
      render: row => (
        <Box>
          <Typography
            variant='caption'
            sx={{
              px: 2,
              py: 0.5,
              borderRadius: 10,
              fontWeight: 600,
              backgroundColor: row.status === 'active' ? '#d0f2d0' : '#fddede',
              color: row.status === 'active' ? 'green' : 'red',
              display: 'inline-block'
            }}
          >
            {row.status.toUpperCase()}
          </Typography>
        </Box>
      )
    },
    {
      id: 'createdAt',
      label: 'Created At',
      render: row => new Date(row.createdAt).toLocaleString()
    },
    {
      id: 'actions',
      label: 'Action',
      render: row => (
        <IconButton onClick={() => handleDeleteClick(row._id)}>
          <Delete color='error' />
        </IconButton>
      )
    }
  ]

  return (
    <Paper sx={{ p: 4, borderRadius: 3, boxShadow: 3 }}>
      <Box mb={3}>
        <Typography variant='h5' fontWeight={600}>
          Announcement Management
        </Typography>
        <Divider sx={{ my: 2 }} />
      </Box>

      {/* Filter and Add */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          mb: 3,
          flexWrap: 'wrap',
          gap: 2
        }}
      >
        <TextField
          label='Search Announcements'
          size='small'
          variant='outlined'
          sx={{ minWidth: 260 }}
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <Button variant='contained' startIcon={<Add />} onClick={() => setOpenAdd(true)}>
          Add Announcement
        </Button>
      </Box>

      {/* Table */}
      <DataTable
        columns={columns}
        rows={filteredRows.map(row => ({ ...row, id: row._id }))}
        loading={isLoading}
        page={0}
        rowsPerPage={filteredRows.length}
        totalCount={filteredRows.length}
        onPageChange={() => {console.log('')}}
        onRowsPerPageChange={() => {console.log('')}}
      />

      {/* Add Modal */}
      <Dialog open={openAdd} onClose={() => setOpenAdd(false)} fullWidth maxWidth='sm'>
        <DialogTitle>Add New Announcement</DialogTitle>
        <DialogContent>
          <TextField
            label='Announcement Text'
            placeholder='Enter announcement message'
            fullWidth
            multiline
            minRows={4}
            value={text}
            onChange={e => setText(e.target.value)}
            sx={{ mt: 2 }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenAdd(false)}>Cancel</Button>
          <Button variant='contained' onClick={handleAddAnnouncement} disabled={addMutation.isPending}>
            Save
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete Confirmation Modal */}
      <Dialog open={confirmDeleteOpen} onClose={() => setConfirmDeleteOpen(false)}>
        <DialogTitle>Confirm Deletion</DialogTitle>
        <DialogContent>
          <Typography>Are you sure you want to delete this announcement?</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmDeleteOpen(false)}>Cancel</Button>
          <Button variant='contained' color='error' onClick={confirmDelete} disabled={deleteMutation.isPending}>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Paper>
  )
}

export default AnnouncementsListPage
