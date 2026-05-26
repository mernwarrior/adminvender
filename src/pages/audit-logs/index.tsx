'use client'

import React, { useState } from 'react'
import {
  Paper,
  Box,
  TextField,
  Typography,
  Divider,

} from '@mui/material'

import moment from 'moment'
import { DataTable, Column } from 'src/components/Table'
import useDebounce from 'src/@core/hooks/useDebounce'
import { useFetchAudits } from 'src/service/AuditService'
import { Audit } from 'src/types/AuditType'

const AuditList: React.FC = () => {
  const [params, setParams] = useState({
    keyword: '',
    page: 1,
    limit: 10,
    action: ''
  })

  const debouncedParams = useDebounce(params, 400)

  const { data, isLoading } = useFetchAudits(debouncedParams)

  const columns: Column<Audit & { id: string }>[] = [
   
    {
      id: 'user',
      label: 'User',
      render: row =>
        `${row.users?.firstName || ''} ${row.users?.lastName || ''}`
    },

    {
      id: 'email',
      label: 'Email',
      render: row => row.users?.email
    },

    {
      id: 'ipAddress',
      label: 'IP Address'
    },

    
 {
      id: 'message',
      label: 'Message'
    },

    {
      id: 'createdAt',
      label: 'Date',
      render: row =>
        moment(row.createdAt).format('DD MMM YYYY, hh:mm A')
    },
    
  ]

  const rows = (data?.data || []).map(item => ({
    ...item,
    id: item._id
  }))

  return (
    <Paper elevation={3} sx={{ p: 4 }}>
      <Box mb={2}>
        <Typography variant="h5">Audit Logs</Typography>
        <Divider sx={{ my: 2 }} />
      </Box>

      {/* Filters */}
      <Box mb={2} display="flex" gap={2}>
        <TextField
          label="Search"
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

export default AuditList