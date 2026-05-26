// src/pages/orders/index.tsx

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
  Chip
} from '@mui/material'

import MoreVertIcon from '@mui/icons-material/MoreVert'
import VisibilityIcon from '@mui/icons-material/Visibility'
import LocalShippingIcon from '@mui/icons-material/LocalShipping'

import { useRouter } from 'next/router'

import toast from 'react-hot-toast'
import moment from 'moment'

import useDebounce from 'src/@core/hooks/useDebounce'

import { DataTable, Column } from 'src/components/Table'

import { Order } from 'src/types/ordersTypes'

import {
  useFetchOrders,
  useUpdateOrderStatus
} from 'src/service/OrderService'

const OrderList: React.FC = () => {
  const router = useRouter()

  const [params, setParams] = useState({
    search: '',
    page: 1,
    limit: 10
  })

  const debouncedParams = useDebounce(
    params,
    300
  )

  const [menuAnchor, setMenuAnchor] =
    useState<null | HTMLElement>(null)

  const [activeRowId, setActiveRowId] =
    useState<string | null>(null)

  // FETCH ORDERS API
  const {
    data,
    isLoading,
    refetch
  } = useFetchOrders(debouncedParams)

  // UPDATE STATUS API
  const updateStatusMutation =
    useUpdateOrderStatus()

  useEffect(() => {
    refetch()
  }, [debouncedParams, refetch])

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

  const handleStatusUpdate = async (
    id: string,
    status: string
  ) => {
    try {
      await updateStatusMutation.mutateAsync({
        id,
        orderStatus: status
      })

      toast.success(
        'Order status updated'
      )

      refetch()
    } catch (error) {
      toast.error(
        'Failed to update status'
      )
    }
  }

  const columns: Column<
    Order & { id: string }
  >[] = [
    {
      id: '_id',
      label: 'Order ID',

      render: row => row._id.slice(-6)
    },

    {
      id: 'customer',
      label: 'Customer',

      render: row =>
        `${row.firstName} ${row.lastName}`
    },

    {
      id: 'mobile',
      label: 'Mobile'
    },

    {
      id: 'city',
      label: 'City'
    },

    {
      id: 'items',
      label: 'Items',

      render: row => row.items.length
    },

    {
      id: 'grandTotal',
      label: 'Total',

      render: row =>
        `₹${row.grandTotal.toLocaleString()}`
    },

   {
  id: 'orderStatus',
  label: 'Status',

  render: row => {
    const status = row.orderStatus?.toLowerCase()

    return (
      <Chip
        label={
          status === 'pending'
            ? 'Pending'
            : status === 'confirmed'
            ? 'Confirmed'
            : status === 'processing'
            ? 'Processing'
            : status === 'shipped'
            ? 'Shipped'
            : status === 'delivered'
            ? 'Delivered'
            : status === 'cancelled'
            ? 'Cancelled'
            : status
        }
        color={
          status === 'delivered'
            ? 'success'
            : status === 'shipped'
            ? 'primary'
            : status === 'cancelled'
            ? 'error'
            : status === 'confirmed'
            ? 'info'
            : status === 'processing'
            ? 'secondary'
            : 'warning'
        }
        size='small'
      />
    )
  }
},

    {
      id: 'date',
      label: 'Date',

      render: row =>
        moment(row.createdAt).format(
          'D MMM YYYY, h:mm A'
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
              open={Boolean(menuAnchor)}
              onClose={handleMenuClose}
            >
              {/* VIEW DETAILS */}
              <MenuItem
                onClick={() => {
                  handleMenuClose()

                  router.push(
                    `/orders/details/${row._id}`
                  )
                }}
              >
                <ListItemIcon>
                  <VisibilityIcon fontSize='small' />
                </ListItemIcon>

                <ListItemText>
                  View Details
                </ListItemText>
              </MenuItem>

              {/* MARK SHIPPED */}
              <MenuItem
                onClick={() => {
                  handleMenuClose()

                  handleStatusUpdate(
                    row._id,
                    'Shipped'
                  )
                }}
              >
                <ListItemIcon>
                  <LocalShippingIcon fontSize='small' />
                </ListItemIcon>

                <ListItemText>
                  Mark as Shipped
                </ListItemText>
              </MenuItem>

              {/* MARK DELIVERED */}
              <MenuItem
                onClick={() => {
                  handleMenuClose()

                  handleStatusUpdate(
                    row._id,
                    'Delivered'
                  )
                }}
              >
                <ListItemIcon>
                  <LocalShippingIcon fontSize='small' />
                </ListItemIcon>

                <ListItemText>
                  Mark as Delivered
                </ListItemText>
              </MenuItem>
            </Menu>
          )}
        </>
      )
    }
  ]

  const rows = (data?.data || []).map(
    order => ({
      ...order,
      id: order._id
    })
  )

  return (
    <Paper elevation={3} sx={{ p: 4 }}>
      <Box mb={2}>
        <Typography variant='h5'>
          Order Management
        </Typography>

        <Divider sx={{ my: 2 }} />
      </Box>

      {/* SEARCH */}
      <Box mb={2}>
        <TextField
          label='Search Order'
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
      </Box>

      {/* TABLE */}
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
    </Paper>
  )
}

export default OrderList