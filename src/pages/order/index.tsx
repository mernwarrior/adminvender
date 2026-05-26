'use client'

import React, { useState } from 'react'
import {
  Paper,
  Box,
  TextField,
  Typography,
  Divider,
  Chip,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Tooltip
} from '@mui/material'

import moment from 'moment'
import { DataTable, Column } from 'src/components/Table'
import useDebounce from 'src/@core/hooks/useDebounce'
import { useFetchOrders } from 'src/service/OrderService'
import { Order } from 'src/types/OrderType'
import { PAYMENT_FILTERS } from 'src/@core/layouts/utils'
import { copyToClipboard } from 'src/@core/layouts/components/copyToClipboard'

const OrderList: React.FC = () => {
  const [params, setParams] = useState({
    keyword: '',
    page: 1,
    limit: 10,
    paymentMethod: ''
  })

  const debouncedParams = useDebounce(params, 400)

  const { data, isLoading } = useFetchOrders(debouncedParams)

  const columns: Column<Order & { id: string }>[] = [
{
  id: 'orderId',
  label: 'Order ID',
  render: (row) => (
    <Tooltip title="Click to copy">
      <Box
        sx={{
          cursor: 'pointer',
          color: '#1976d2',
          fontWeight: 500,
          '&:hover': { textDecoration: 'underline' },
        }}
        onClick={() =>
          copyToClipboard(row.orderId, "Ticket copied!")
        }
      >
        {row.orderId}
      </Box>
    </Tooltip>
  ),
},
   {
  id: 'amount',
  label: 'Amount',
  render: (row) => `$${row.amount}`
},

    {
      id: 'ticketQuantity',
      label: 'Tickets'
    },

    {
      id: 'paymentMethod',
      label: 'Payment Method',
      render: row => (
        <Chip label={row.paymentMethod} size="small" color="primary" />
      )
    },

    {
      id: 'paymentStatus',
      label: 'Payment Status',
      render: row => (
        <Chip
          label={row.paymentStatus}
          size="small"
          color={
            row.paymentStatus === 'completed'
              ? 'success'
              : row.paymentStatus === 'failed'
              ? 'error'
              : 'warning'
          }
        />
      )
    },

    {
      id: 'ticketIds',
      label: 'Tickets',
      render: row => row.ticketIds?.length || 0
    },

    {
      id: 'createdAt',
      label: 'Created At',
      render: row =>
        moment(row.createdAt).format('DD MMM YYYY, hh:mm A')
    }
  ]

  const rows = (data?.data || []).map(item => ({
    ...item,
    id: item._id
  }))

  return (
    <Paper elevation={3} sx={{ p: 4 }}>
      <Box mb={2}>
        <Typography variant="h5">Order Management</Typography>
        <Divider sx={{ my: 2 }} />
      </Box>

      {/* Filters */}
     <Box mb={2} display="flex" gap={2}>
  <TextField
    label="Search order"
    size="small"
    value={params.keyword}
    onChange={e =>
      setParams(p => ({
        ...p,
        keyword: e.target.value,
        page: 1
      }))
    }
  />

  {/* ✅ Payment Method Dropdown */}
  <FormControl size="small" sx={{ minWidth: 180 }}>
    <InputLabel>Payment Method</InputLabel>
    <Select
      label="Payment Method"
      value={params.paymentMethod}
      onChange={e =>
        setParams(p => ({
          ...p,
          paymentMethod: e.target.value,
          page: 1
        }))
      }
    >
      <MenuItem value="">
        <em>All</em>
      </MenuItem>

      {PAYMENT_FILTERS.map(option => (
        <MenuItem key={option.value} value={option.value}>
          {option.label}
        </MenuItem>
      ))}
    </Select>
  </FormControl>
</Box>
      <DataTable
        columns={columns}
        rows={rows}
        loading={isLoading}
        page={params.page - 1}
        rowsPerPage={params.limit}
        totalCount={data?.totalCount || 0}
        onPageChange={(_, newPage) =>
          setParams(p => ({ ...p, page: newPage + 1 }))
        }
        onRowsPerPageChange={e =>
          setParams(p => ({
            ...p,
            limit: +e.target.value,
            page: 1
          }))
        }
      />
    </Paper>
  )
}

export default OrderList