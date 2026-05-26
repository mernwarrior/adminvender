"use client";

import React, { useEffect, useState } from "react";
import {
  Box,
  TextField,
  Typography,
  Paper,
  Divider,
  Menu,
  MenuItem,
  IconButton,
  ListItemIcon,
  ListItemText,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Avatar,
} from "@mui/material";

import { DataTable, Column } from "../../components/Table";
import Chip from "src/@core/components/mui/chip";
import moment from "moment";
import toast from "react-hot-toast";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import DeleteIcon from "@mui/icons-material/Delete";
import BlockIcon from "@mui/icons-material/Block";

import {
  useFetchCustomerList,
  useUpdateCustomerStatus,
  useDeleteCustomer,
} from "src/service/customerService";

import { Customer, CustomerApiParams } from "src/types/customerType";
import useDebounce from "src/@core/hooks/useDebounce";
import { BASE_URL } from "src/configs/axios.config";
import { getInitials } from "src/@core/utils/get-initials";

export const USER_STATUS = Object.freeze({
  ACTIVE: "active",
  INACTIVE: "inactive",
  BLOCKED: "blocked",
  PENDING: "pending",
  BANNED: "banned",
});
const avatarColors = ['#185FA5', '#2e7d32', '#c62828', '#6a1b9a', '#e65100', '#00695c']
const getAvatarColor = (name: string) =>
  avatarColors[name.charCodeAt(0) % avatarColors.length]

const CustomerListPage: React.FC = () => {
  const [params, setParams] = useState<CustomerApiParams>({
    keyword: "",
    page: 1,
    limit: 10,
  });
const getStatusColor = (status: string) => {
  switch (status) {
    case USER_STATUS.ACTIVE:
      return "success";
    case USER_STATUS.INACTIVE:
      return "default";
    case USER_STATUS.BLOCKED:
      return "error";
    case USER_STATUS.PENDING:
      return "warning";
    case USER_STATUS.BANNED:
      return "error";
    default:
      return "default";
  }
};
  const debounce = useDebounce(params, 400);

  const [menuAnchor, setMenuAnchor] = useState<null | HTMLElement>(null);
  const [activeRowId, setActiveRowId] = useState<string | null>(null);

  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [customerToDelete, setCustomerToDelete] = useState<Customer | null>(
    null
  );

  // status modal states
  const [statusModalOpen, setStatusModalOpen] = useState(false);
  const [confirmStatusOpen, setConfirmStatusOpen] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState<string>("");
  const [customerForStatus, setCustomerForStatus] = useState<Customer | null>(
    null
  );

  const { data, isLoading, refetch } = useFetchCustomerList(debounce);

  const { mutate: changeStatus } = useUpdateCustomerStatus({
    onSuccess: () => {
      toast.success("Status updated successfully");
      refetch();
    },
    onError: () => {
      toast.error("Failed to update status");
    },
  });

  const { mutate: deleteUser } = useDeleteCustomer({
    onSuccess: () => {
      toast.success("User deleted successfully");
      refetch();
    },
    onError: () => {
      toast.error("Delete failed");
    },
  });

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, id: string) => {
    setMenuAnchor(event.currentTarget);
    setActiveRowId(id);
  };

  const handleMenuClose = () => {
    setMenuAnchor(null);
    setActiveRowId(null);
  };

  const handleDeleteClick = (row: Customer) => {
    setCustomerToDelete(row);
    setDeleteConfirmOpen(true);
    handleMenuClose();
  };

  const handleConfirmDelete = () => {
    if (!customerToDelete) return;

    deleteUser({
      id: customerToDelete._id,
    });

    setDeleteConfirmOpen(false);
    setCustomerToDelete(null);
  };

  const handleSearchChange = (keyword: string) => {
    setParams((prev) => ({
      ...prev,
      keyword,
      page: 1,
    }));
  };

  const handlePageChange = (page: number) => {
    setParams((prev) => ({
      ...prev,
      page,
    }));
  };

  const handleRowsPerPageChange = (limit: number) => {
    setParams((prev) => ({
      ...prev,
      limit,
      page: 1,
    }));
  };

  const columns: Column<Customer>[] = [
    {
          id: "name",
          label: "Name",
          render: (row: Customer) => (
            <Box display="flex" alignItems="center" gap={1.5}>
              <Avatar
                src={
                  row.avatar
                    ? `${BASE_URL}/${row.avatar}`
                    : undefined
                }
                sx={{
                  width: 32,
                  height: 32,
                  fontSize: 12,
                  bgcolor: getAvatarColor(row.firstName as string),
                }}
              >
                {getInitials(`${row.firstName ?? ""} ${row.lastName ?? ""}`)}
              </Avatar>

              <Typography variant="body2">
                {row.firstName} {row.lastName ?? ""}
              </Typography>
            </Box>
          ),
        },
  
    {
      id: "email",
      label: "Email",
    },
    {
  id: "phone",
  label: "Phone",
  render: (row) =>
    row?.phoneNo
      ? `${row.countryCode || ''} ${row.phoneNo}`
      : "N/A",
},
    {
      id: "role",
      label: "Role",
    },
    {
      id: "provider",
      label: "Provider",
    },
    {
      id: "createdAt",
      label: "Date",
      render: (row) => (
        <div style={{ width: "160px" }}>
          {moment(row.createdAt).format("DD MMM YYYY, hh:mm A")}
        </div>
      ),
    },
   {
  id: "status",
  label: "Status",
  render: (row) => (
    <Chip
      label={row.status}
      color={getStatusColor(row.status)}
    />
  ),
},
    {
      id: "actions",
      label: "Actions",
      render: (row) => (
        <>
          <IconButton size="small" onClick={(e) => handleMenuOpen(e, row._id)}>
            <MoreVertIcon fontSize="small" />
          </IconButton>

          {activeRowId === row._id && (
            <Menu
              anchorEl={menuAnchor}
              open
              onClose={handleMenuClose}
              anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
              transformOrigin={{ vertical: "top", horizontal: "right" }}
            >
              <MenuItem
                onClick={() => {
                  setCustomerForStatus(row);
                  setStatusModalOpen(true);
                  handleMenuClose();
                }}
              >
                <ListItemIcon>
                  <BlockIcon fontSize="small" />
                </ListItemIcon>
                <ListItemText>Change Status</ListItemText>
              </MenuItem>

              <MenuItem onClick={() => handleDeleteClick(row)}>
                <ListItemIcon>
                  <DeleteIcon fontSize="small" />
                </ListItemIcon>

                <ListItemText>Delete</ListItemText>
              </MenuItem>
            </Menu>
          )}
        </>
      ),
    },
  ];

  useEffect(() => {
    refetch();
  }, [debounce]);

  return (
    <Paper sx={{ p: 4, borderRadius: 3, boxShadow: 3 }}>
      <Box mb={3}>
        <Typography variant="h5" fontWeight="bold">
          Customer List
        </Typography>

        <Divider sx={{ mt: 2 }} />
      </Box>

      <Box display="flex" gap={2} mb={3}>
        <TextField
          label="Search Customers"
          size="small"
          sx={{ maxWidth: 300 }}
          value={params.keyword}
          onChange={(e) => handleSearchChange(e.target.value)}
        />
      </Box>

      <DataTable
        columns={columns}
        rows={data?.data || []}
        loading={isLoading}
        page={params.page - 1}
        rowsPerPage={params.limit}
        totalCount={data?.totalCount || 0}
        onPageChange={(_, newPage) => handlePageChange(newPage + 1)}
        onRowsPerPageChange={(e) =>
          handleRowsPerPageChange(parseInt(e.target.value, 10))
        }
      />

      {/* STATUS SELECT MODAL */}
<Dialog
  open={statusModalOpen}
  onClose={() => setStatusModalOpen(false)}
  maxWidth="sm"
  fullWidth
>
  <DialogTitle>Select Status</DialogTitle>

  <DialogContent>
    <TextField
      select
      fullWidth
      label="User Status"
      value={selectedStatus}
      onChange={(e) => setSelectedStatus(e.target.value)}
      sx={{ mt: 2 }}
    >
      {Object.values(USER_STATUS).map((status) => (
        <MenuItem key={status} value={status}>
          {status}
        </MenuItem>
      ))}
    </TextField>
  </DialogContent>

  <DialogActions>
    <Button onClick={() => setStatusModalOpen(false)}>Cancel</Button>

    <Button
      variant="contained"
      disabled={!selectedStatus}
      onClick={() => {
        setStatusModalOpen(false);
        setConfirmStatusOpen(true);
      }}
    >
      Change
    </Button>
  </DialogActions>
</Dialog>
      {/* STATUS CONFIRM MODAL */}

      <Dialog
        open={confirmStatusOpen}
        onClose={() => setConfirmStatusOpen(false)}
      >
        <DialogTitle>Confirm Status Change</DialogTitle>

        <DialogContent>
          <Typography>
            Are you sure you want to change status to{" "}
            <b>{selectedStatus}</b> ?
          </Typography>
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setConfirmStatusOpen(false)}>Cancel</Button>

          <Button
            variant="contained"
            onClick={() => {
              if (!customerForStatus) return;

              changeStatus({
                id: customerForStatus._id,
                status: selectedStatus,
              });

              setConfirmStatusOpen(false);
              setSelectedStatus("");
              setCustomerForStatus(null);
            }}
          >
            Confirm
          </Button>
        </DialogActions>
      </Dialog>

      {/* DELETE CONFIRM MODAL */}

      <Dialog
        open={deleteConfirmOpen}
        onClose={() => setDeleteConfirmOpen(false)}
      >
        <DialogTitle>Confirm Delete</DialogTitle>

        <DialogContent sx={{ textAlign: "center" }}>
          <Typography sx={{ mb: 2 }}>
            Are you sure you want to delete this profile?
          </Typography>

          {customerToDelete && (
            <Typography variant="h6" fontWeight={600}>
              {customerToDelete.firstName} {customerToDelete.lastName}
            </Typography>
          )}
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setDeleteConfirmOpen(false)}>Cancel</Button>

          <Button
            variant="contained"
            color="error"
            onClick={handleConfirmDelete}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
};

export default CustomerListPage;