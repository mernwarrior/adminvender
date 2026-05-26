'use client'

import React, { useState } from 'react'
import {
  Paper,
  Box,
  TextField,
  Typography,
  Divider,
  Chip,
  Autocomplete,
  CircularProgress,
  Tooltip
} from '@mui/material'

import moment from 'moment'
import { DataTable, Column } from 'src/components/Table'
import useDebounce from 'src/@core/hooks/useDebounce'
// import { useFetchTickets } from 'src/service/TicketService'
// import { Ticket } from 'src/types/TicketType'
import { BASE_URL } from 'src/configs/axios.config'
import { useFetchTickets } from 'src/service/getticketService'
import { Ticket } from 'src/types/getticket'
import ImageViewer2 from 'src/utils/ImageViewer2'
import { useFetchCustomerList } from 'src/service/customerService'
import { copyToClipboard } from 'src/@core/layouts/components/copyToClipboard'

const TicketList: React.FC = () => {
  const [params, setParams] = useState({
     userId: '', 
    page: 1,
    limit: 10
  })
  const [userSearch, setUserSearch] = useState('')

const { data: customerData, isLoading: customerLoading } =
  useFetchCustomerList({
    keyword: userSearch,
    page: 1,
    limit: 1000
  })

  const debouncedParams = useDebounce(params, 400)

  const { data, isLoading } = useFetchTickets(debouncedParams)

  const columns: Column<Ticket & { id: string }>[] = [
  
    {
      id: 'ticketNumber',
      label: 'Ticket No',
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
              copyToClipboard(row.ticketNumber, "Ticket copied!")
            }
          >
            {row.ticketNumber}
          </Box>
        </Tooltip>
      ),
    },
    {
      id: 'raffle',
      label: 'Raffle Title',
      render: row => row.raffle?.title
    },
      {
      id: 'featureMedia',
      label: 'Image',
      render: row => {
        const imgUrl = `${BASE_URL}/${row.raffle?.featureMedia}`

        return row.raffle?.featureMedia ? (
          <ImageViewer2 src={imgUrl} alt={row.raffle?.title} width={60} height={60} />
        ) : (
          'No Image'
        )
      }
    },
 

    {
      id: 'user',
      label: 'User',
      render: row =>
        `${row.user?.firstName || ''} ${row.user?.lastName || ''}`
    },

    {
      id: 'email',
      label: 'Email',
      render: row => row.user?.email
    },

    {
      id: 'status',
      label: 'Status',
      render: row => (
        <Chip
          label={row.status}
          color={
            row.status === 'completed'
              ? 'success'
              : row.status === 'rejected'
              ? 'error'
              : row.status === 'approved'
              ? 'success'
              : 'warning'
          }
          size="small"
          sx={{ textTransform: 'capitalize' }}
        />
      )
    },

    {
      id: 'isWinner',
      label: 'Winner',
      render: row => (row.isWinner ? 'Yes' : 'No')
    },

    {
      id: 'createdAt',
      label: 'Created Date',
      render: row =>
        moment(row.createdAt).format('DD MMM YYYY, hh:mm A')
    },
    {
      id: 'raffleEndDate',
      label: 'Raffle End-Date',
      render: row =>
        moment(row.raffle?.raffleEndDate).format('DD MMM YYYY, hh:mm A')
    },
  ]

  const rows = (data?.data || []).map(item => ({
    ...item,
    id: item._id
  }))

  return (
    <Paper elevation={3} sx={{ p: 4 }}>
      <Box mb={2}>
        <Typography variant="h5">Ticket Management</Typography>
        <Divider sx={{ my: 2 }} />
      </Box>

     <Box mb={2}>
  <Box mb={2}>
 <Autocomplete
  size="small"
  options={customerData?.data || []}
  loading={customerLoading}

  getOptionLabel={(option) =>
    `${option.firstName || ''} ${option.lastName || ''}`
  }

  onInputChange={(_, value) => {
    setUserSearch(value)
  }}

  onChange={(_, value) => {
    setParams(p => ({
      ...p,
      userId: value?._id || '',
      page: 1
    }))
  }}

  sx={{
    maxWidth: 300,

    // 👇 EXACT TextField small size match
    '& .MuiOutlinedInput-root': {
      padding: 0,
      height: 40
    },
    '& .MuiOutlinedInput-input': {
      padding: '10.5px 14px'
    }
  }}

  renderInput={(params) => (
    <TextField
      {...params}
      label="Search Customers"
      size="small"
    />
  )}
/>
</Box>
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

export default TicketList