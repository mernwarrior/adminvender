'use client'

import React, { useState } from 'react'
import {
  Box,
  Paper,
  Typography,
  Divider,
  TextField,
  MenuItem,
  IconButton,
  Menu,
  ListItemIcon,
  ListItemText, Dialog,
  DialogContent,
  DialogTitle,
  Button,
  Tooltip
} from '@mui/material'
import moment from 'moment'

import { DataTable, Column } from 'src/components/Table'
import { BASE_URL } from 'src/configs/axios.config'
import ImageViewer2 from 'src/utils/ImageViewer2'
import { useKycPrizes,useUpdateAdminApprove,useUpdateKyc } from 'src/service/kycService'
import { KycPrize } from 'src/types/KycPrizeType'
import { STATUS_OPTIONS } from 'src/@core/layouts/utils'
import { GridMoreVertIcon } from '@mui/x-data-grid'
import EditIcon from '@mui/icons-material/Edit'
import toast from 'react-hot-toast'
import { copyToClipboard } from 'src/@core/layouts/components/copyToClipboard'

const KycListPage = () => {
  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(10)
  const [ticketNo, setTicketNo] = useState('')
  const [status, setStatus] = useState('')

  const [viewerOpen, setViewerOpen] = useState(false)
const [viewerFiles, setViewerFiles] = useState<string[]>([])
const [currentIndex, setCurrentIndex] = useState(0)

const openViewer = (files: string[]) => {
  const fullUrls = files.map((f) => `${BASE_URL}/${f}`)
  setViewerFiles(fullUrls)
  setCurrentIndex(0)
  setViewerOpen(true)
}


  const { data, isLoading, refetch } = useKycPrizes(
    page,
    limit,
    ticketNo,
    status
  )

const [menuAnchor, setMenuAnchor] = useState<null | HTMLElement>(null)
const [activeRowId, setActiveRowId] = useState<string | null>(null)

const [openModal, setOpenModal] = useState(false)
const [selectedRow, setSelectedRow] = useState<KycPrize | null>(null)
const [selectedStatus, setSelectedStatus] = useState('')
const { mutate: updateKyc, isPending } = useUpdateKyc()

const [adminModalOpen, setAdminModalOpen] = useState(false)
const [adminAction, setAdminAction] = useState<'approved' | 'rejected'>('approved')
const [adminNote, setAdminNote] = useState('')
const [selectedId, setSelectedId] = useState<string | null>(null)

const { mutate: adminApprove, isPending: adminLoading } = useUpdateAdminApprove()

const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, id: string) => {
  setMenuAnchor(event.currentTarget)
  setActiveRowId(id)
}

const handleMenuClose = () => {
  setMenuAnchor(null)
  setActiveRowId(null)
}
const handleEdit = (row: KycPrize) => {
  setSelectedRow(row)
  setSelectedStatus(row.status)
  setOpenModal(true)
  handleMenuClose()
}


const handleOpenAdminModal = (raffleId: string) => {
  setSelectedId(raffleId)
  setAdminAction('approved') // default
  setAdminNote('')
  setAdminModalOpen(true)
  handleMenuClose()
}


const handleUpdate = () => {
  if (!selectedRow) return

  updateKyc(
    {
      id: selectedRow._id,
      status: selectedStatus,
    },
    {
      onSuccess: (res: any) => {
        toast.success(res?.message || "Updated successfully")
        setOpenModal(false)
        refetch()
      },
      onError: (err: any) => {
        toast.error(err?.response?.data?.message || "Error")
      },
    }
  )
}
  // helpers
const getStatusColor = (status: string) => {
  switch (status) {
    case 'kyc_pending':
      return '#9ca3af' // gray

    case 'kyc_submitted':
      return '#f59e0b' // amber

    case 'kyc_verified':
    case 'kyc_approved':
      return '#10b981' // green

    case 'kyc_failed':
    case 'rejected':
      return '#ef4444' // red

    case 'delivery_pending':
      return '#3b82f6' // blue

    case 'prize_in_delivery':
      return '#6366f1' // indigo

    case 'proof_submitted':
      return '#8b5cf6' // violet

    case 'approved':
      return '#16a34a' // strong green

    case 'completed':
      return '#059669' // emerald

    case 'cancelled':
      return '#6b7280' // gray

    default:
      return '#6b7280'
  }
}

  const formatStatus = (status: string) =>
    status.replace(/_/g, ' ').toUpperCase()

const columns: Column<KycPrize>[] = [
  {
    id: 'ticketNumber',
    label: 'Ticket No',
  },
  {
    id: 'hostName',
    label: 'Host',
  },
  {
    id: 'winnerName',
    label: 'Winner',
  },

  // ✅ KYC DOC FIXED
  {
    id: 'kycDocument',
    label: 'KYC Doc',
    render: (row) =>
      row.kycDocument ? (
        <Button onClick={() => openViewer([row.kycDocument])}>
          View
        </Button>
      ) : (
        '-'
      ),
  },



  // ✅ HOST PROOF
  {
    id: 'hostDeliveryProof',
    label: 'Host Proof',
    render: (row) =>
      row.hostDeliveryProof?.length ? (
        <Button onClick={() => openViewer(row.hostDeliveryProof)}>
          View
        </Button>
      ) : (
        '-'
      ),
  },

  // ✅ WINNER PROOF
  {
    id: 'winnerProof',
    label: 'Winner Proof',
    render: (row) =>
      row.winnerProof?.length ? (
        <Button onClick={() => openViewer(row.winnerProof)}>
          View
        </Button>
      ) : (
        '-'
      ),
  },

  // ✅ ADMIN APPROVE
  {
    id: 'admin',
    label: 'Approval',
    render: (row) =>
      row.adminApprovedAt
        ? new Date(row.adminApprovedAt).toLocaleString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
          })
        : '-',

  
  },

    // ✅ STATUS TEXT ONLY
  {
    id: 'status',
    label: 'Status',
    render: (row) => (
      <Typography
        sx={{
          color: getStatusColor(row.status),
          fontWeight: 400,
        }}
      >
        {formatStatus(row.status)}
      </Typography>
    ),
  },

  // ✅ ACTION MENU (NEW)
  {
    id: 'action',
    label: 'Action',
    render: (row) => (
      <>
        <IconButton size="small" onClick={(e) => handleMenuOpen(e, row._id)}>
          <GridMoreVertIcon fontSize="small" />
        </IconButton>

        {activeRowId === row._id && (
          <Menu anchorEl={menuAnchor} open onClose={handleMenuClose}>
            
            {/* EDIT KYC */}
            <MenuItem onClick={() => handleEdit(row)}>
              <ListItemIcon>
                <EditIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText>Edit KYC</ListItemText>
            </MenuItem>

            {/* APPROVE PRIZE */}
            <MenuItem onClick={() => handleOpenAdminModal(row.raffleId)}>
                     <ListItemIcon>
                <EditIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText>Approve Prize</ListItemText>
            </MenuItem>

          </Menu>
        )}
      </>
    ),
  },
]

const handleAdminSubmit = () => {

  if (!selectedId) return
  // console.log('passs')

  adminApprove(
    {
      raffleId: selectedId,
      action: adminAction,
      adminNote,
    } as any,
    {
    onSuccess: (res: any) => {
        toast.success(res?.message || "Updated successfully")
       setAdminModalOpen(false)
       refetch()
      },
      onError: (err: any) => {
        toast.error(err?.response?.data?.message || "Error")
      },
    }
  )
}

  return (
    <Paper sx={{ p: 4, borderRadius: 3 }}>
      {/* HEADER */}
      <Typography variant="h5" fontWeight={600}>
        KYC List
      </Typography>
      <Divider sx={{ my: 2 }} />

      {/* FILTERS */}
      <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
        <TextField
          label="Search Ticket No"
          size="small"
          value={ticketNo}
          onChange={(e) => {
            setTicketNo(e.target.value)
            setPage(1)
          }}
        />

        <TextField
          select
          label="Status"
          size="small"
          value={status}
          onChange={(e) => {
            setStatus(e.target.value)
            setPage(1)
          }}
          sx={{ minWidth: 180 }}
        >
          {STATUS_OPTIONS.map((item) => (
            <MenuItem key={item.value} value={item.value}>
              {item.label}
            </MenuItem>
          ))}
        </TextField>
      </Box>

      {/* TABLE */}
      <DataTable<KycPrize>
        columns={columns}
        rows={(data?.data || []).map((row) => ({
          ...row,
          id: row._id,
        }))}
        loading={isLoading}
        page={page - 1}
        rowsPerPage={limit}
        totalCount={data?.totalCount || 0}
        onPageChange={(_, newPage) => setPage(newPage + 1)}
        onRowsPerPageChange={(e) =>
          setLimit(parseInt(e.target.value))
        }
      />
      <Dialog open={openModal} onClose={() => setOpenModal(false)}>
  <DialogTitle>Update KYC Status</DialogTitle>

  <DialogContent>
    <Box sx={{ mt: 2, minWidth: 300 }}>
      <TextField
        select
        fullWidth
        label="Select Status"
        value={selectedStatus}
        onChange={(e) => setSelectedStatus(e.target.value)}
      >
        <MenuItem value="kyc_approved">KYC Approved</MenuItem>
        <MenuItem value="kyc_failed">KYC Failed</MenuItem>
      </TextField>

      <Box mt={3} display="flex" justifyContent="flex-end" gap={2}>
        <Button onClick={() => setOpenModal(false)}>
          Cancel
        </Button>

        <Button
          variant="contained"
          onClick={handleUpdate}
          disabled={isPending}
        >
          {isPending ? "Updating..." : "Update"}
        </Button>
      </Box>
    </Box>
  </DialogContent>
</Dialog>

<Dialog open={viewerOpen} onClose={() => setViewerOpen(false)} maxWidth="md">
  <DialogContent>
    {viewerFiles.length > 0 && (
      <Box textAlign="center">
        {viewerFiles[currentIndex].endsWith('.mp4') ? (
          <video
            src={viewerFiles[currentIndex]}
            controls
            style={{ width: '100%', maxHeight: 400 }}
          />
        ) : (
          <img
            src={viewerFiles[currentIndex]}
            style={{ width: '100%', maxHeight: 400 }}
          />
        )}

        {/* Controls */}
        <Box mt={2} display="flex" justifyContent="space-between">
          <Button
            disabled={currentIndex === 0}
            onClick={() => setCurrentIndex((prev) => prev - 1)}
          >
            Prev
          </Button>

          <Button
            disabled={currentIndex === viewerFiles.length - 1}
            onClick={() => setCurrentIndex((prev) => prev + 1)}
          >
            Next
          </Button>
        </Box>
      </Box>
    )}
  </DialogContent>
</Dialog>

<Dialog open={adminModalOpen} onClose={() => setAdminModalOpen(false)}>
  <DialogTitle>Admin Review</DialogTitle>

  <DialogContent>
    <Box sx={{ mt: 2, minWidth: 300, display: 'flex', flexDirection: 'column', gap: 2 }}>
      
      {/* STATUS */}
      <TextField
        select
        label="Select Action"
        value={adminAction}
        onChange={(e) => setAdminAction(e.target.value as 'approved' | 'rejected')}
        fullWidth
      >
       <MenuItem value="approved">APPROVED</MenuItem>
<MenuItem value="rejected">REJECTED</MenuItem>
      </TextField>

      {/* NOTE */}
      <TextField
        label="Admin Note"
        multiline
        rows={3}
        value={adminNote}
        onChange={(e) => setAdminNote(e.target.value)}
        fullWidth
      />

      {/* BUTTONS */}
      <Box display="flex" justifyContent="flex-end" gap={2}>
        <Button onClick={() => setAdminModalOpen(false)}>
          Cancel
        </Button>

        <Button
          variant="contained"
          onClick={handleAdminSubmit}
          disabled={adminLoading}
        >
          {adminLoading ? 'Submitting...' : 'Submit'}
        </Button>
      </Box>
    </Box>
  </DialogContent>
</Dialog>

    </Paper>
    
  )
}

export default KycListPage