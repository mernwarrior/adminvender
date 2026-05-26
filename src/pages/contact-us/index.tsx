// 'use client'

// import React, { useState } from 'react'
// import {
//   Paper,
//   Box,
//   TextField,
//   Typography,
//   Divider,
//   IconButton,
//   CircularProgress,
//   Menu,
//   MenuItem,
//   ListItemIcon,
//   ListItemText,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   Button
// } from '@mui/material'
// import EditIcon from '@mui/icons-material/Edit'
// import MoreVertIcon from '@mui/icons-material/MoreVert'
// import DeleteIcon from '@mui/icons-material/Delete'
// import useDebounce from 'src/@core/hooks/useDebounce'
// import { DataTable, Column } from 'src/components/Table'
// import moment from 'moment'
// import toast from 'react-hot-toast'
// import { Contact } from 'src/types/contactType'
// import ContactEditModal from './ContactEditModal'
// import { useDeleteContact, useFetchContacts } from 'src/service/contactService'

// const ContactList: React.FC = () => {
//   const [params, setParams] = useState({ page: 1, limit: 10, keyword: '' })

//   //console.log(params.page)
//   const debouncedParams = useDebounce(params, 300)

//   const [menuAnchor, setMenuAnchor] = useState<null | HTMLElement>(null)
//   const [activeRowId, setActiveRowId] = useState<string | null>(null)
//   const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false)
//   const [contactToDelete, setContactToDelete] = useState<Contact | null>(null)

//   const { data, isLoading, refetch } = useFetchContacts(debouncedParams)

//   //console.log('contact data ', data)
//   const { mutate: deleteContact, isPending: isDeleting } = useDeleteContact({
//     onSuccess: () => {
//       toast.success('Contact deleted')
//       setDeleteConfirmOpen(false)
//       setContactToDelete(null)
//       refetch()
//     },
//     onError: err => {
//       toast.error((err as any)?.response?.data?.message || 'Failed to delete')
//     }
//   })

//   // Edit modal state
//   const [editOpen, setEditOpen] = useState(false)
//   const [editId, setEditId] = useState<string | null>(null)

//   const handleMenuOpen = (e: React.MouseEvent<HTMLElement>, id: string) => {
//     setMenuAnchor(e.currentTarget)
//     setActiveRowId(id)
//   }

//   const handleMenuClose = () => {
//     setMenuAnchor(null)
//     setActiveRowId(null)
//   }

//   const handleDeleteClick = (contact: Contact) => {
//     handleMenuClose()
//     setContactToDelete(contact)
//     setDeleteConfirmOpen(true)
//   }

//   const handleConfirmDelete = () => {
//     if (contactToDelete?._id) {
//       deleteContact({ _id: contactToDelete._id })
//     }
//   }

//   const openEditModal = (id: string) => {
//     setEditId(id)
//     setEditOpen(true)
//     handleMenuClose()
//   }

//   const closeEditModal = () => {
//     setEditOpen(false)
//     setEditId(null)
//   }

//   const columns: Column<Contact>[] = [
//     { id: 'fullName', label: 'Full Name' },
//     { id: 'email', label: 'Email' },
//     { id: 'phoneNo', label: 'Phone No' },
//     { id: 'subject', label: 'Subject' },
//     { id: 'message', label: 'Message' },
//     {
//       id: 'isResolved',
//       label: 'Resolved',
//       render: row => (
//         <span
//           style={{
//             backgroundColor: row.isResolved ? '#d4edda' : '#fff3cd',
//             color: row.isResolved ? '#155724' : '#856404',
//             padding: '4px 8px',
//             borderRadius: 4,
//             fontWeight: 500,
//             display: 'inline-block'
//           }}
//         >
//           {row.isResolved ? 'Success' : 'Pending'}
//         </span>
//       )
//     },
//     {
//       id: 'createdAt',
//       label: 'Created At',
//       render: row => moment(row.createdAt).format('D MMM YYYY, h:mm A')
//     },
//     {
//       id: 'action',
//       label: 'Action',
//       render: row => (
//         <>
//           <IconButton size='small' onClick={e => handleMenuOpen(e, row._id)}>
//             <MoreVertIcon fontSize='small' />
//           </IconButton>
//           {activeRowId === row._id && (
//             <Menu
//               anchorEl={menuAnchor}
//               open
//               onClose={handleMenuClose}
//               anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
//               transformOrigin={{ vertical: 'top', horizontal: 'right' }}
//             >
//               <MenuItem onClick={() => openEditModal(row._id)}>
//                 <ListItemIcon>
//                   <EditIcon fontSize='small' />
//                 </ListItemIcon>
//                 <ListItemText>Edit</ListItemText>
//               </MenuItem>
//               <MenuItem onClick={() => handleDeleteClick(row)}>
//                 <ListItemIcon>
//                   <DeleteIcon fontSize='small' />
//                 </ListItemIcon>
//                 <ListItemText>Delete</ListItemText>
//               </MenuItem>
//             </Menu>
//           )}
//         </>
//       )
//     }
//   ]

//   const rows = (data?.data || []).map(contact => ({
//     ...contact,
//     id: contact._id
//   }))

//   return (
//     <Paper elevation={3} sx={{ p: 4 }}>
//       <Box mb={2}>
//         <Typography variant='h5'>Contact Management</Typography>
//         <Divider sx={{ my: 2 }} />
//       </Box>

//       <Box mb={2} display='flex' alignItems='center' gap={2} justifyContent='space-between'>
//         <TextField
//           label='Search by name/email'
//           size='small'
//           value={params.keyword}
//           onChange={e => setParams(p => ({ ...p, keyword: e.target.value, page: 1 }))}
//           sx={{ minWidth: 250 }}
//         />
//       </Box>

//       {isLoading ? (
//         <CircularProgress />
//       ) : (
//         <DataTable
//           columns={columns}
//           rows={rows}
//           loading={isLoading}
//           page={params.page - 1} // MUI expects 0-based page index
//           rowsPerPage={params.limit}
//           totalCount={data?.totalCount || 0}
//           onPageChange={(_, newPage) => setParams(p => ({ ...p, page: newPage + 1 }))}
//           onRowsPerPageChange={e => setParams(p => ({ ...p, limit: +e.target.value, page: 1 }))}
//         />
//       )}

//       <Dialog open={deleteConfirmOpen} onClose={() => setDeleteConfirmOpen(false)}>
//         <DialogTitle>Confirm Delete</DialogTitle>
//         <DialogContent sx={{ textAlign: 'center', pb: 1 }}>
//           <Typography variant='body1' color='textSecondary' sx={{ mb: 2 }}>
//             Are you sure you want to delete this Contact?
//           </Typography>
//           <Typography variant='h6' fontWeight={600}>
//             “{contactToDelete?.fullName}”
//           </Typography>
//         </DialogContent>

//         <DialogActions>
//           <Button
//             variant='outlined'
//             color='inherit'
//             onClick={() => setDeleteConfirmOpen(false)}
//             disabled={isDeleting}
//             sx={{ px: 4 }}
//           >
//             Cancel
//           </Button>
//           <Button variant='contained' color='error' onClick={handleConfirmDelete} disabled={isDeleting} sx={{ px: 4 }}>
//             {isDeleting ? 'Deleting…' : 'Delete'}
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* Edit Modal */}
//       <ContactEditModal open={editOpen} onClose={closeEditModal} contactId={editId} onSuccess={refetch} />
//     </Paper>
//   )
// }

// export default ContactList

import React from 'react'
import ComingSoon from 'src/components/staticPages/CommingSoon'
export default function index() {
  return <div><ComingSoon/></div>
}

