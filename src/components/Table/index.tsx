import React from 'react'
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  CircularProgress,
  useTheme
} from '@mui/material'
import { Box } from '@mui/system'
import TablePaginationActions from './TablePaginationActions'

export interface Column<T> {
  id?: keyof T | string
  label: string
  render?: (row: T, rowIndex: number) => React.ReactNode
  align?: 'left' | 'center' | 'right' | 'justify' | 'inherit'
  width?: string | number
}

interface DataTableProps<T> {
  title?: string
  columns: Column<T>[]
  rows: T[]
  loading?: boolean
  page: number
  rowsPerPage: number
  totalCount: number
  onPageChange: (event: unknown, newPage: number) => void
  onRowsPerPageChange: (event: React.ChangeEvent<HTMLInputElement>) => void
  hidePagination?: boolean
  onRowClick?: (row: T, index: number) => void
  selectableRows?: boolean
}

export function DataTable<T>({
  title,
  columns,
  rows,
  loading = false,
  page,
  rowsPerPage,
  totalCount,
  onPageChange,
  onRowsPerPageChange,
  hidePagination,
  onRowClick,
  selectableRows = true
}: DataTableProps<T>) {
  const theme = useTheme()
  const [selectedRow, setSelectedRow] = React.useState<number | null>(null)

  const handleRowClick = (row: T, idx: number) => {
    if (selectableRows) {
      setSelectedRow(selectedRow === idx ? null : idx)
    }
    if (onRowClick) {
      onRowClick(row, idx)
    }
  }

  return (
    <>
      {title && <h2>{title}</h2>}

      {loading ? (
        <Box
          sx={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            py: 4
          }}
        >
          <CircularProgress />
        </Box>
      ) : (
        <>
          <TableContainer>
            <Table stickyHeader>
              <TableHead>
                <TableRow>
                  {/* Index Column Header */}
                  <TableCell>#</TableCell>
                  {/* Dynamic Column Headers */}
                  {columns.map((column, index) => (
                    <TableCell
                      key={index}
                      align={column.align || 'left'}
                      sx={{ width: column.width }}
                    >
                      {column.label}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>

              <TableBody>
                {rows.length > 0 ? (
                  rows.map((row, idx) => (
                    <TableRow
                      key={idx}
                      onClick={() => handleRowClick(row, idx)}
                      sx={{
                        cursor: selectableRows ? 'pointer' : 'default',
                        backgroundColor: selectedRow === idx ?
                          theme.palette.action.selected :
                          'inherit',
                        '&:hover': {
                          backgroundColor: theme.palette.action.hover
                        }
                      }}
                    >
                      {/* Pagination-aware Index Cell */}
                      <TableCell>{page * rowsPerPage + idx + 1}</TableCell>

                      {columns.map((column, colIdx) => (
                        <TableCell
                          key={colIdx}
                          align={column.align || 'left'}
                          sx={{ width: column.width }}
                        >
                          {column.render
                            ? column.render(row, page * rowsPerPage + idx)
                            : (row as any)[column.id as keyof T]}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell
                      colSpan={columns.length + 1}
                      align="center"
                      sx={{ padding: '20px', color: 'text.secondary' }}
                    >
                      No records found
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>

          {!hidePagination && (
            <TablePagination
              component='div'
              count={totalCount}
              page={page}
              onPageChange={onPageChange}
              rowsPerPage={rowsPerPage}
              onRowsPerPageChange={onRowsPerPageChange}
              rowsPerPageOptions={[5, 10, 25, 50]}
              ActionsComponent={TablePaginationActions}
              sx={{
                '.MuiTablePagination-toolbar': {
                  paddingLeft: 2
                }
              }}
            />
          )}
        </>
      )}
    </>
  )
}