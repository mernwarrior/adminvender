import React, { useState } from "react";
import { Switch, Typography, Box } from "@mui/material";

export default function Withdrawal() {
  const [status, setStatus] = useState(false); // false = Pending, true = Approved

  const handleToggle = () => {
    setStatus((prev) => !prev);
  };

  return (
    <Box>
      <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
        Withdrawal Status
      </Typography>
      <Box display="flex" alignItems="center" gap={2}>
        <Switch checked={status} onChange={handleToggle} color="primary" />
        <Typography>{status ? "Approved" : "Pending"}</Typography>
      </Box>
    </Box>
  );
}
