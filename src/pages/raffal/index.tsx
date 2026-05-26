'use client'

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
  Button,
  Chip
} from '@mui/material'

import MoreVertIcon from '@mui/icons-material/MoreVert'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'

import { useRouter } from 'next/router'
import toast from 'react-hot-toast'

import { DataTable, Column } from 'src/components/Table'
import useDebounce from 'src/@core/hooks/useDebounce'

// import { useFetchRaffals, useDeleteRaffal } from 'src/service/raffalService'
import { Raffal } from 'src/types/RaffalType'

import ImageViewer2 from 'src/utils/ImageViewer2'
import { useDeleteRaffal, useFetchRaffals } from 'src/service/RaffalService'
import moment from 'moment'
import { BASE_URL } from 'src/configs/axios.config'

const RaffalList: React.FC = () => {
  const router = useRouter()

  const [params, setParams] = useState({
    keyword: '',
    page: 1,
    limit: 10
  })

const getStatusColor = (
  status: "approved"  | "rejected" | "pending" | "ended" | "completed"
) => {
  switch (status) {
    case "approved":
      return "success";
    case "completed":
      return "success";  
    case "ended":
      return "default";
    case "rejected":
      return "error";
    case "pending":
      return "warning";
    case "rejected":
      return "error";
    default:
      return "default";
  }
};

  const debouncedParams = useDebounce(params, 400)

  const [menuAnchor, setMenuAnchor] = useState<null | HTMLElement>(null)
  const [activeRowId, setActiveRowId] = useState<string | null>(null)

  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false)
  const [raffalToDelete, setRaffalToDelete] = useState<Raffal | null>(null)

  const { data, isLoading, refetch } = useFetchRaffals(debouncedParams)

  const { mutate: deleteRaffal, isPending: isDeleting } = useDeleteRaffal({
    onSuccess: () => {
      toast.success('Raffal deleted successfully')
      setDeleteConfirmOpen(false)
      setRaffalToDelete(null)
      refetch()
    },
    onError: err =>
      toast.error((err as any)?.response?.data?.message || 'Failed to delete raffal')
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

  const handleEdit = (raffal: Raffal) => {
    handleMenuClose()
    router.push(`/raffal/edit/${raffal._id}`)
  }

  const handleDeleteClick = (raffal: Raffal) => {
    handleMenuClose()
    setRaffalToDelete(raffal)
    setDeleteConfirmOpen(true)
  }

  const handleConfirmDelete = () => {
    if (raffalToDelete?._id) {
      deleteRaffal({ _id: raffalToDelete._id })
    }
  }

  const columns: Column<Raffal & { id: string }>[] = [
    { id: 'raffleId', label: 'Raffle ID' },

    { id: 'title', label: 'Title' },

    // { id: 'description', label: 'Description' },

    {
      id: 'featureMedia',
      label: 'Image',
      render: row => {
        const imgUrl = `${BASE_URL}/${row.featureMedia}`

        return row.featureMedia ? (
          <ImageViewer2 src={imgUrl} alt={row.title} width={60} height={60} />
        ) : (
          'No Image'
        )
      }
    },

    { id: 'ticketPrice', label: 'Ticket Price' },

    { id: 'totalTickets', label: 'Total Tickets' },

    { id: 'maxTicketsPerUser', label: 'Max/User' },

 
{
  id: "status",
  label: "Status",
  render: (row: any) => (
    <Chip
      label={row.status}
      color={getStatusColor(row.status)}
      size="small"
      sx={{ textTransform: "capitalize" }}
    />
  ),
},
{
          id: "raffleStartDate",
          label: "Start Date",
          render: (row) => (
            <div style={{ width: "160px" }}>
              {moment(row.raffleStartDate).format("DD MMM YYYY, hh:mm A")}
            </div>
          ),
        },
 {
          id: "raffleEndDate",
          label: "Start Date",
          render: (row) => (
            <div style={{ width: "160px" }}>
              {moment(row.raffleEndDate).format("DD MMM YYYY, hh:mm A")}
            </div>
          ),
        },
 


   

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

  const rows = (data?.data || []).map(item => ({
    ...item,
    id: item._id
  }))

  return (
    <Paper elevation={3} sx={{ p: 4 }}>
      <Box mb={2}>
        <Typography variant='h5'>Raffal Management</Typography>
        <Divider sx={{ my: 2 }} />
      </Box>

      <Box mb={2} display='flex' alignItems='center' gap={2} justifyContent='space-between'>
        <TextField
          label='Search raffal'
          size='small'
          value={params.keyword}
          onChange={e =>
            setParams(p => ({
              ...p,
              keyword: e.target.value,
              page: 1
            }))
          }
          sx={{ minWidth: 250 }}
        />

        {/* <Button variant='contained' color='primary' onClick={() => router.push('/raffal/create')}>
          Add Raffal
        </Button> */}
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

      <Dialog open={deleteConfirmOpen} onClose={() => setDeleteConfirmOpen(false)}>
        <DialogTitle>Confirm Delete</DialogTitle>

        <DialogContent sx={{ textAlign: 'center', pb: 1 }}>
          <Typography variant='body1' color='textSecondary' sx={{ mb: 2 }}>
            Are you sure you want to delete this raffal?
          </Typography>

          <Typography variant='h6' fontWeight={600}>
            “{raffalToDelete?.title}”
          </Typography>
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setDeleteConfirmOpen(false)} disabled={isDeleting}>
            Cancel
          </Button>

          <Button
            variant='contained'
            color='error'
            onClick={handleConfirmDelete}
            disabled={isDeleting}
          >
            {isDeleting ? 'Deleting…' : 'Delete'}
          </Button>
        </DialogActions>
      </Dialog>
    </Paper>
  )
}

export default RaffalList