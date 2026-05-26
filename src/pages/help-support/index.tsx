'use client'

import React, { useEffect, useState } from 'react'
import { Box, Divider, Paper, Typography, TextField, Dialog, DialogContent, IconButton, Button } from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import moment from 'moment'

// import { useFetchSupportTickets } from 'src/service/TicketService'
import { DataTable, Column } from 'src/components/Table'
import { TableAction } from 'src/components/Table/TableAction'
// import { View, Edit } from './Modal/Modals'
import { useCloseTicket, useFetchSupportTickets } from 'src/service/SupportTicketService'
import { BASE_URL } from 'src/configs/axios.config'
import ImageViewer2 from 'src/utils/ImageViewer2'
import { SupportTicket } from 'src/types/SupportTicketType'
import toast from 'react-hot-toast'
import ViewModal from './Modal/Modals'

const SupportTicketListPage: React.FC = () => {
  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(10)
  const [search, setSearch] = useState('')
  const [selectedTicket, setSelectedTicket] = useState<any>()
  const [openEditModal, setOpenEditModal] = useState(false)
  const [openViewModal, setOpenViewModal] = useState(false)
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [openModal, setOpenModal] = useState(false)

  const { data, isLoading, refetch } = useFetchSupportTickets(page, limit, search)

const [openCloseModal, setOpenCloseModal] = useState(false)
const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null)

const { mutate: closeTicketApi, isPending: closing } = useCloseTicket()

  const handdeOpenViewModal = (row: any) => {
    setOpenViewModal(true)
    setSelectedTicket(row)
  }

 
const handleCloseTicket = () => {
  if (!selectedTicketId) return

  closeTicketApi(selectedTicketId, {
    onSuccess: (res: any) => {
      toast.success(res?.message || "Ticket closed successfully")
      setOpenCloseModal(false)
      setSelectedTicketId(null)
    },
    onError: (err: any) => {
      toast.error(
        err?.response?.data?.message || "Something went wrong"
      )
    }
  })
}
  const columns: Column<any>[] = [
  { id: '_id', label: 'Ticket ID' },

  {
    id: 'name',
    label: 'Customer Name',
    render: (row) =>
      `${row.user?.firstName || ''} ${row.user?.lastName || ''}` || 'N/A',
  },

  {
    id: 'email',
    label: 'Customer Email',
    render: (row) => row.user?.email ?? 'N/A',
  },

  {
    id: 'status',
    label: 'Status',
    render: (row) => {
      let color = '#6b7280';

      if (row.status === 'open') color = '#ef4444';
      else if (row.status === 'in_progress') color = '#f59e0b';
      else if (row.status === 'closed') color = '#10b981';

      return (
        <Box
          sx={{
            px: 2,
            py: 0.5,
            borderRadius: 10,
            fontSize: 13,
            fontWeight: 600,
            color: 'white',
            backgroundColor: color,
            textTransform: 'capitalize',
          }}
        >
          {row.status.replace('_', ' ')}
        </Box>
      );
    },
  },



   {
        id: 'screenshot',
        label: 'Screenshot',
        render: row => {
          const imgUrl = `${BASE_URL}/${row.screenshot}`
  
          return row.screenshot ? (
            <ImageViewer2 src={imgUrl} alt={row.raffle?.title} width={60} height={60} />
          ) : (
            'No Image'
          )
        }
      },

  { id: 'category', label: 'Category' },

  {
    id: 'subCategory',
    label: 'Sub Category', 
  },

  {
    id: 'unreadCount',
    label: 'Unread',
    render: (row) => (
      <div
        style={{
          backgroundColor: 'Green',
          color: 'white',
          padding: '4px 8px',
          borderRadius: '20px',
          fontSize: 12,
          textAlign: 'center',
          minWidth: 30,
        }}
      >
        {row.unreadCount}
      </div>
    ),
  },

  {
    id: 'lastMessage',
    label: 'Last Message',
    render: (row) => row.lastMessage ?? '-',
  },

  {
    id: 'createdAt',
    label: 'Created At',
    render: (row) =>
      moment(row.createdAt).format('DD MMM YYYY, hh:mm A'),
  },

  {
  id: 'action',
  label: 'Action',
  render: (row) => (
    <TableAction
      options={[
        { label: 'View', onClick: () => handdeOpenViewModal(row) },
        {
          label: 'Close',
          onClick: () => {
            setSelectedTicketId(row._id)
            setOpenCloseModal(true)
          }
        }
      ]}
    />
  ),
}
];
  useEffect(() => {
    refetch()
  }, [search, page, limit])

  return (
    <Paper sx={{ p: 4, borderRadius: 3, boxShadow: 3 }}>
      <Box mb={3}>
        <Typography variant='h5' fontWeight={600}>
          Help-Support List Page
        </Typography>
        <Divider sx={{ my: 2 }} />
      </Box>

      <Box sx={{ mb: 3, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
        <TextField
          label='Search by Name'
          variant='outlined'
          size='small'
          sx={{ minWidth: 250 }}
          value={search}
          onChange={e => {
            setSearch(e.target.value)
            setPage(1)
          }}
        />
      </Box>

      <Dialog open={openModal} onClose={() => setOpenModal(false)} maxWidth='md'>
        <IconButton
          aria-label='close'
          onClick={() => setOpenModal(false)}
          sx={{
            position: 'absolute',
            right: 8,
            top: 8,
            color: theme => theme.palette.grey[500]
          }}
        >
          <CloseIcon />
        </IconButton>
        <DialogContent>
          {selectedImage && (
            <img
              src={selectedImage}
              alt='Full Screenshot'
              style={{ maxWidth: '100%', maxHeight: '80vh', display: 'block', margin: 'auto' }}
            />
          )}
        </DialogContent>
      </Dialog>

<DataTable<SupportTicket>
  columns={columns}
  rows={(data?.data || []).map((row: SupportTicket) => ({
    ...row,
    id: row._id,
  }))}
  loading={isLoading}
  page={page - 1}
  rowsPerPage={limit}
  totalCount={data?.totalCount || 0}
  onPageChange={(_, newPage) => setPage(newPage + 1)}
  onRowsPerPageChange={(e) => setLimit(parseInt(e.target.value))}
/>
    <ViewModal
  open={openViewModal}
  onClose={() => setOpenViewModal(false)}
  ticket={selectedTicket}
/>
     <Dialog
  open={openCloseModal}
  onClose={() => setOpenCloseModal(false)}
>
  <DialogContent>
    <Typography variant="h6" mb={2}>
      Are you sure?
    </Typography>

    <Typography mb={3}>
      Do you really want to close this ticket?
    </Typography>

    <Box display="flex" justifyContent="flex-end" gap={2}>
      <Button
        variant="outlined"
        onClick={() => setOpenCloseModal(false)}
      >
        Cancel
      </Button>

      <Button
        variant="contained"
        color="error"
        onClick={handleCloseTicket}
        disabled={closing}
      >
        {closing ? "Closing..." : "Close Ticket"}
      </Button>
    </Box>
  </DialogContent>
</Dialog>
    </Paper>
  )
}

export default SupportTicketListPage
