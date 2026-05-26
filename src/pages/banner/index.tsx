import React, { useState, useEffect } from 'react'
import {
  Paper,
  Box,
  Typography,
  Divider,
  CircularProgress,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from '@mui/material'
import toast from 'react-hot-toast'
import useDebounce from 'src/@core/hooks/useDebounce'
import { DataTable, Column } from 'src/components/Table'
import { useRouter } from 'next/router'

const mediaBaseUrl = process?.env?.NEXT_PUBLIC_MEDIA_BASE_URL
import { BannerData, ListAPIParams } from 'src/types/bannerTypes'
import { TableAction } from 'src/components/Table/TableAction'
import { useFetchBannerList, useDeletebanner } from 'src/service/bannerService'
import ImageViewer from 'src/components/Image/ImageViewer'

const DeleteModal = ({
  open,
  handdleClose,
  id,
  refetch
}: {
  open: boolean
  handdleClose: () => void
  id: string
  refetch: () => void
}) => {
  const onError = (err: any) => {
    const message = err?.response?.data?.message ?? 'Banner deletion failed.'
    toast.error(message)
    handdleClose()
  }
  const onSuccess = () => {
    toast.success('Banner deleted successfully.')
    handdleClose()
    refetch()
  }
  const { mutate, isPaused } = useDeletebanner({ onError, onSuccess })

  return (
    <Dialog open={open} onClose={handdleClose}>
      <DialogTitle>Confirm Delete</DialogTitle>
      <DialogContent sx={{ textAlign: 'center', pb: 1 }}>
        <Typography variant='body1' color='textSecondary' sx={{ mb: 2 }}>
          Are you sure you want to delete ?
        </Typography>
      </DialogContent>
      <DialogActions>
        <Button variant='outlined' color='inherit' sx={{ px: 4 }} onClick={handdleClose}>
          Cancel
        </Button>
        <Button variant='contained' color='error' sx={{ px: 4 }} disabled={isPaused} onClick={() => mutate(id)}>
          {isPaused ? <CircularProgress size={20} /> : 'Delete'}
        </Button>
      </DialogActions>
    </Dialog>
  )
}
const BlogList = () => {
  const router = useRouter()
  const [showDelete, setShowDelete] = useState(false)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [params, setParams] = useState<ListAPIParams>({
    page: 1,
    limit: 10,
    keyword: ''
  })
  const debounve = useDebounce(params, 1000)
  const { data, isLoading, refetch } = useFetchBannerList(params)
  const handleBlogrefetch = () => refetch()
  const handdeShowDelete = (id: string) => {
    setSelectedId(id)
    setShowDelete(true)
  }
  const columns: Column<BannerData>[] = [
    {
      id: 'image',
      label: 'Image',
      render: row => (
        <ImageViewer
          src={`${mediaBaseUrl}/uploads/${row?.image}`}
          alt={row?.image}
          thumbWidth={100}
          thumbHeight={100}
        />
      )
    },
    {
      id: 'type',
      label: 'Type'
    },
    {
      id: 'sortOrder',
      label: 'Order'
    },
    {
      id: 'Action',
      label: 'Action',
      render: row => <TableAction options={[{ label: 'Delete', onClick: () => handdeShowDelete(row?._id) }]} />
    }
  ]
  useEffect(() => {
    handleBlogrefetch()
  }, [debounve])

  return (
    <Paper elevation={3} sx={{ p: 4 }}>
      <Box mb={2}>
        <Typography variant='h5'>Banner Management</Typography>
        <Divider sx={{ my: 2 }} />
      </Box>
      <Box mb={2} display='flex' alignItems='center' gap={2} justifyContent='end' marginTop={5}>
        <Button variant='contained' color='primary' onClick={() => router.push('/banner/add')}>
          Add Banner
        </Button>
      </Box>

      {isLoading ? (
        <Box sx={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <CircularProgress />
        </Box>
      ) : (
        <DataTable
          columns={columns}
          rows={data?.data ?? []}
          loading={isLoading}
          page={params.page - 1}
          rowsPerPage={params.limit}
          totalCount={data?.totalCount || 0}
          onPageChange={(_, newPage) => setParams(p => ({ ...p, page: newPage + 1 }))}
          onRowsPerPageChange={e => setParams(p => ({ ...p, limit: +e.target.value, page: 1 }))}
        />
      )}

      <DeleteModal
        open={showDelete}
        handdleClose={() => setShowDelete(false)}
        id={selectedId ?? ''}
        refetch={handleBlogrefetch}
      />
    </Paper>
  )
}

export default BlogList
