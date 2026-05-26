'use client'

import React, { useState } from 'react'
import {
  Paper,
  Box,
  TextField,
  Typography,
  Divider,
  Chip,
  Tooltip,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  IconButton,
  Menu,
  ListItemIcon,
  ListItemText,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  CircularProgress
} from '@mui/material'
import { GridMoreVertIcon } from '@mui/x-data-grid'
import EditIcon from '@mui/icons-material/Edit'
import moment from 'moment'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { DataTable, Column } from 'src/components/Table'
import useDebounce from 'src/@core/hooks/useDebounce'
import { useFetchWithdrawals, approveWithdrawal } from 'src/service/withdrawalService'
import { Withdrawal } from 'src/types/withdrawalType'
import { copyToClipboard } from 'src/@core/layouts/components/copyToClipboard'
import { DATE_FILTERS, STATUS_FILTERS } from 'src/@core/layouts/utils'



type ApprovalStatus = 'approved' | 'rejected'

interface ApprovePayload {
  status: ApprovalStatus
  rejectionReason?: string
}


const WithdrawalList: React.FC = () => {
  const queryClient = useQueryClient()

  const [params, setParams] = useState({
    page: 1,
    limit: 10,
    keyword: '',
    status: 'all',
    dateFilter: 'all',
    startDate: '',
    endDate: ''
  })

 
  const [menuAnchor, setMenuAnchor] = useState<null | HTMLElement>(null)
  const [activeRowId, setActiveRowId] = useState<string | null>(null)

  
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedId, setSelectedId] = useState('')
  const [approvalStatus, setApprovalStatus] = useState<ApprovalStatus | ''>('')
  const [rejectionReason, setRejectionReason] = useState('')

  const debouncedParams = useDebounce(params, 400)
  const { data, isLoading } = useFetchWithdrawals(debouncedParams)

  
  const { mutate, isPending } = useMutation({
    mutationFn: (payload: ApprovePayload) => approveWithdrawal(selectedId, payload),
   onSuccess: async () => {
  toast.success(
    approvalStatus === 'approved' ? 'Withdrawal approved!' : 'Withdrawal rejected.'
  )
  await queryClient.refetchQueries({ queryKey: ['withdrawals'], exact: false })
  handleModalClose()
},
    onError: () => {
      toast.error('Something went wrong. Please try again.')
    }
  })
  

  
  const handleMenuOpen = (e: React.MouseEvent<HTMLElement>, rowId: string) => {
    setMenuAnchor(e.currentTarget)
    setActiveRowId(rowId)
  }

  const handleMenuClose = () => {
    setMenuAnchor(null)
    setActiveRowId(null)
  }

  
  const handleModalOpen = (withdrawalId: string) => {
    setSelectedId(withdrawalId)
    setModalOpen(true)
    handleMenuClose()
  }

  const handleModalClose = () => {
    setModalOpen(false)
    setSelectedId('')
    setApprovalStatus('')
    setRejectionReason('')
  }

  const handleSubmit = () => {
    if (!approvalStatus) return
    const payload: ApprovePayload = { status: approvalStatus }
    if (approvalStatus === 'rejected') payload.rejectionReason = rejectionReason
    mutate(payload)
  }

  const isSubmitDisabled =
    !approvalStatus ||
    isPending ||
    (approvalStatus === 'rejected' && !rejectionReason.trim())


  const columns: Column<Withdrawal & { id: string }>[] = [
    // {
    //   id: '_id',
    //   label: 'Withdrawal ID',
    //   render: row => (
    //     <Tooltip title='Click to copy'>
    //       <Box
    //         sx={{
    //           cursor: 'pointer',
    //           color: '#1976d2',
    //           fontWeight: 500,
    //           '&:hover': { textDecoration: 'underline' }
    //         }}
    //         onClick={() => copyToClipboard(row._id, 'ID copied!')}
    //       >
    //         {row._id}
    //       </Box>
    //     </Tooltip>
    //   )
    // },
    { id: 'userName', label: 'User Name' },
    { id: 'email', label: 'Email' },
    {
      id: 'amount',
      label: 'Amount',
      render: row => `$${row.amount.toFixed(2)}`
    },
    {
      id: 'commission',
      label: 'Commission',
      render: row => `$${row.commission.toFixed(2)}`
    },
    {
      id: 'status',
      label: 'Status',
      render: row => (
        <Chip
          label={row.status}
          size='small'
          color={
            row.status === 'approved'
              ? 'success'
              : row.status === 'rejected'
              ? 'error'
              : 'warning'
          }
        />
      )
    },
    {
      id: 'approvedAt',
      label: 'Approved At / Reason',
      render: row => {
        if ((row.status === 'approved') && row.approvedAt) {
          return moment(row.approvedAt).format('DD MMM YYYY, hh:mm A')
        }
        if (row.status === 'rejected' && row.rejectionReason) {
          return (
            <Tooltip title={row.rejectionReason}>
              <Box
                sx={{
                  maxWidth: 160,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                  color: 'error.main'
                }}
              >
                {row.rejectionReason}
              </Box>
            </Tooltip>
          )
        }

        return '—'
      }
    },
    {
      id: 'action',
      label: 'Action',
      render: row => (
        <>
          <IconButton
            size='small'
            onClick={e => handleMenuOpen(e, row._id)}
            disabled={row.status !== 'pending'}
          >
            <GridMoreVertIcon fontSize='small' />
          </IconButton>

          {activeRowId === row._id && (
            <Menu
              anchorEl={menuAnchor}
              open={Boolean(menuAnchor) && activeRowId === row._id}
              onClose={handleMenuClose}
              anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
              transformOrigin={{ vertical: 'top', horizontal: 'right' }}
            >
              <MenuItem onClick={() => handleModalOpen(row._id)}>
                <ListItemIcon>
                  <EditIcon fontSize='small' />
                </ListItemIcon>
                <ListItemText>Change Status</ListItemText>
              </MenuItem>
            </Menu>
          )}
        </>
      )
    }
  ]

  const rows = (data?.data || []).map(item => ({ ...item, id: item._id }))

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <Paper elevation={3} sx={{ p: 4 }}>
      {/* ── Header ── */}
      <Box mb={2}>
        <Typography variant='h5'>Withdrawal Management</Typography>
        <Divider sx={{ my: 2 }} />
      </Box>

      {/* ── Filters ── */}
      <Box mb={4} display='flex' gap={4} flexWrap='wrap' alignItems='center'>
      <TextField
    label="Search Name, UserName, email…"
    placeholder="Name, UserName, email…"
    value={params.keyword}
    onChange={e =>
      setParams(p => ({ ...p, keyword: e.target.value, page: 1 }))
    }
    sx={{
      flex: 1,
      minWidth: 150,
      '& .MuiInputBase-root': {
        height: 40,
      },
    }}
  />
        <FormControl size='small' sx={{ minWidth: 150 }}>
          <InputLabel>Status</InputLabel>
          <Select
            label='Status'
            value={params.status}
            onChange={e => setParams(p => ({ ...p, status: e.target.value, page: 1 }))}
          >
            {STATUS_FILTERS.map(opt => (
              <MenuItem key={opt.value} value={opt.value}>
                {opt.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl size='small' sx={{ minWidth: 160 }}>
          <InputLabel>Date Range</InputLabel>
          <Select
            label='Date Range'
            value={params.dateFilter}
            onChange={e =>
              setParams(p => ({
                ...p,
                dateFilter: e.target.value,
                startDate: e.target.value !== 'custom' ? '' : p.startDate,
                endDate: e.target.value !== 'custom' ? '' : p.endDate,
                page: 1
              }))
            }
          >
            {DATE_FILTERS.map(opt => (
              <MenuItem key={opt.value} value={opt.value}>
                {opt.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {params.dateFilter === 'custom' && (
          <>
            <TextField
              label='Start Date'
              type='date'
              size='small'
              InputLabelProps={{ shrink: true }}
              value={params.startDate}
              onChange={e => setParams(p => ({ ...p, startDate: e.target.value, page: 1 }))}
            />
            <TextField
              label='End Date'
              type='date'
              size='small'
              InputLabelProps={{ shrink: true }}
              value={params.endDate}
              onChange={e => setParams(p => ({ ...p, endDate: e.target.value, page: 1 }))}
            />
          </>
        )}
      </Box>

      {/* ── Table ── */}
      <DataTable
        columns={columns}
        rows={rows}
        loading={isLoading}
        page={params.page - 1}
        rowsPerPage={params.limit}
        totalCount={data?.totalCount || 0}
        onPageChange={(_, newPage) => setParams(p => ({ ...p, page: newPage + 1 }))}
        onRowsPerPageChange={e =>
          setParams(p => ({ ...p, limit: +e.target.value, page: 1 }))
        }
      />

      {/* ── Review Modal ── */}
      <Dialog open={modalOpen} onClose={handleModalClose} maxWidth='xs' fullWidth>
        <DialogTitle>Review Withdrawal</DialogTitle>

        <DialogContent>
          <Box display='flex' flexDirection='column' gap={3} mt={1}>
            <Typography variant='body2' color='text.secondary'>
              Select an action for withdrawal ID:{' '}
              <strong>#{selectedId.slice(-6).toUpperCase()}</strong>
            </Typography>

            {/* Status Select */}
            <FormControl fullWidth size='small'>
              <InputLabel>Action</InputLabel>
              <Select
                label='Action'
                value={approvalStatus}
                onChange={e => {
                  setApprovalStatus(e.target.value as ApprovalStatus)
                  if (e.target.value !== 'rejected') setRejectionReason('')
                }}
              >
                <MenuItem value='approved'>Approved</MenuItem>
                <MenuItem value='rejected'>Reject</MenuItem>
              </Select>
            </FormControl>

            {/* Rejection Reason — only when rejected */}
            {approvalStatus === 'rejected' && (
              <TextField
                label='Rejection Reason'
                placeholder='Enter reason for rejection…'
                multiline
                rows={3}
                size='small'
                fullWidth
                value={rejectionReason}
                onChange={e => setRejectionReason(e.target.value)}
                error={!rejectionReason.trim()}
                helperText={
                  !rejectionReason.trim() ? 'Rejection reason is required' : ''
                }
              />
            )}
          </Box>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={handleModalClose} disabled={isPending} color='inherit'>
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={isSubmitDisabled}
            variant='contained'
            color={approvalStatus === 'rejected' ? 'error' : 'primary'}
            startIcon={isPending ? <CircularProgress size={16} color='inherit' /> : null}
          >
            {isPending ? 'Submitting…' : 'Confirm'}
          </Button>
        </DialogActions>
      </Dialog>
    </Paper>
  )
}

export default WithdrawalList