import React from "react";
import {  Box, Button } from "@mui/material";

export default function Withdrawal() {
  const handleGiveAffiliate = () => {
    console.log("Affiliate given to users");

    // Add your API or logic here
  };

  const handleGiveStaking = () => {
    console.log("Staking given to users");

    // Add your API or logic here
  };

  return (
    <Box display="flex" flexDirection="column" gap={3}>
      {/* Action Buttons */}
      <Box display="flex" gap={2}>
        <Button variant="contained" color="primary" onClick={handleGiveAffiliate}>
          Give Affiliate to Users
        </Button>
        <Button variant="contained" color="secondary" onClick={handleGiveStaking}>
          Give Staking to Users
        </Button>
      </Box>
    </Box>
  );
}
